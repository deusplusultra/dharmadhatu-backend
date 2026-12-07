import type { Server as HttpServer } from 'node:http';
import { WebSocket, WebSocketServer } from 'ws';
import { REALMS } from '../data/realms.js';
import { getRegionalSchedule } from '../services/ceremonyScheduler.js';

interface PilgrimSocketState {
  socket: WebSocket;
  userId: string;
  realmId: string;
  regionTz: string;
  posture: 'idle' | 'bowing' | 'circumambulating' | 'meditating';
  x: number;
  z: number;
}

export class CeremonyShardHub {
  private wss: WebSocketServer;
  private clients = new Map<WebSocket, PilgrimSocketState>();
  private heartbeatTimer: NodeJS.Timeout;

  constructor(httpServer: HttpServer) {
    this.wss = new WebSocketServer({ server: httpServer, path: '/ws/sanctuary' });

    this.wss.on('connection', (socket, req) => {
      const url = new URL(req.url || '/ws/sanctuary', 'http://localhost');
      const realmId = url.searchParams.get('realm') || 'shakyamuni';
      const regionTz = url.searchParams.get('tz') || 'UTC';
      const userId = url.searchParams.get('userId') || `pilgrim-${Math.random().toString(36).slice(2, 8)}`;

      const state: PilgrimSocketState = {
        socket,
        userId,
        realmId,
        regionTz,
        posture: 'idle',
        x: (Math.random() - 0.5) * 6,
        z: 4 + Math.random() * 5,
      };
      this.clients.set(socket, state);

      // Send immediate shard welcome + deterministic regional clock
      this.send(socket, {
        type: 'shard_welcome',
        realmId,
        userId,
        schedule: getRegionalSchedule(regionTz),
        practitionersInRealm: this.getRealmCount(realmId),
      });

      this.broadcastRealmPresence(realmId);

      socket.on('message', (raw) => {
        try {
          const msg = JSON.parse(raw.toString());
          this.handleClientMessage(state, msg);
        } catch {
          // ignore malformed frames
        }
      });

      socket.on('close', () => {
        const prevRealm = state.realmId;
        this.clients.delete(socket);
        this.broadcastRealmPresence(prevRealm);
      });
    });

    // Periodic synchronized ceremony phase broadcast every 10 seconds
    this.heartbeatTimer = setInterval(() => {
      for (const client of this.clients.values()) {
        if (client.socket.readyState === WebSocket.OPEN) {
          this.send(client.socket, {
            type: 'ceremony_tick',
            realmId: client.realmId,
            schedule: getRegionalSchedule(client.regionTz),
          });
        }
      }
    }, 10000);
  }

  private handleClientMessage(state: PilgrimSocketState, msg: Record<string, unknown>): void {
    switch (msg.type) {
      case 'switch_realm': {
        const nextRealm = typeof msg.realmId === 'string' ? msg.realmId : 'shakyamuni';
        const prev = state.realmId;
        state.realmId = nextRealm;
        this.broadcastRealmPresence(prev);
        this.broadcastRealmPresence(nextRealm);
        break;
      }
      case 'posture_update': {
        const p = msg.posture;
        if (p === 'idle' || p === 'bowing' || p === 'circumambulating' || p === 'meditating') {
          state.posture = p;
        }
        if (typeof msg.x === 'number') state.x = msg.x;
        if (typeof msg.z === 'number') state.z = msg.z;
        this.broadcastToRealm(state.realmId, {
          type: 'pilgrim_state',
          userId: state.userId,
          posture: state.posture,
          x: state.x,
          z: state.z,
        });
        break;
      }
      case 'bell_strike': {
        this.broadcastToRealm(state.realmId, {
          type: 'bell_strike',
          byUserId: state.userId,
          timestamp: Date.now(),
        });
        break;
      }
      case 'rejoice_lamp': {
        this.broadcastToRealm(state.realmId, {
          type: 'rejoice_arc',
          offeringId: msg.offeringId,
          byUserId: state.userId,
          timestamp: Date.now(),
        });
        break;
      }
      case 'visit_station': {
        if (typeof msg.stationId === 'string') {
          this.broadcastToRealm(state.realmId, {
            type: 'pilgrim_station_visited',
            userId: state.userId,
            realmId: state.realmId,
            stationId: msg.stationId,
            timestamp: Date.now(),
          });
        }
        break;
      }
      case 'perform_station_ritual': {
        if (typeof msg.stationId === 'string') {
          this.broadcastToRealm(state.realmId, {
            type: 'station_ritual_performed',
            userId: state.userId,
            realmId: state.realmId,
            stationId: msg.stationId,
            actionKey: typeof msg.actionKey === 'string' ? msg.actionKey : undefined,
            timestamp: Date.now(),
          });
        }
        break;
      }
    }
  }

  public broadcastOfferingEnshrined(realmId: string, offering: Record<string, unknown>): void {
    this.broadcastToRealm(realmId, {
      type: 'offering_enshrined',
      offering,
    });
  }

  public broadcastStationRitual(realmId: string, payload: Record<string, unknown>): void {
    this.broadcastToRealm(realmId, {
      type: 'station_ritual_performed',
      ...payload,
      timestamp: Date.now(),
    });
  }

  public broadcastRejoice(realmId: string, offeringId: string, rejoiceCount: number): void {
    this.broadcastToRealm(realmId, {
      type: 'rejoice_arc',
      offeringId,
      rejoiceCount,
      timestamp: Date.now(),
    });
  }

  private getRealmCount(realmId: string): number {
    const realm = REALMS.find((r) => r.id === realmId);
    let live = 0;
    for (const c of this.clients.values()) {
      if (c.realmId === realmId) live++;
    }
    return (realm?.basePractitioners ?? 120) + live;
  }

  private broadcastRealmPresence(realmId: string): void {
    const pilgrims = Array.from(this.clients.values())
      .filter((c) => c.realmId === realmId)
      .slice(0, 200)
      .map((c) => ({ userId: c.userId, posture: c.posture, x: c.x, z: c.z }));

    this.broadcastToRealm(realmId, {
      type: 'realm_presence',
      realmId,
      practitionersInRealm: this.getRealmCount(realmId),
      pilgrims,
    });
  }

  private broadcastToRealm(realmId: string, payload: unknown): void {
    const data = JSON.stringify(payload);
    for (const c of this.clients.values()) {
      if (c.realmId === realmId && c.socket.readyState === WebSocket.OPEN) {
        c.socket.send(data);
      }
    }
  }

  private send(socket: WebSocket, payload: unknown): void {
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(payload));
    }
  }

  public close(): void {
    clearInterval(this.heartbeatTimer);
    this.wss.close();
  }
}
