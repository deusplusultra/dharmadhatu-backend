import assert from 'node:assert/strict';
import { WebSocket } from 'ws';
import { createDharmadhatuServer } from './server.js';

async function runSmokeTests() {
  const { httpServer, shardHub } = createDharmadhatuServer();

  await new Promise<void>((resolve) => httpServer.listen(0, '127.0.0.1', resolve));
  const addr = httpServer.address();
  assert(addr && typeof addr === 'object', 'Expected server address');
  const base = `http://127.0.0.1:${addr.port}`;

  try {
    // 1. Health & 22 Realms × 3 Stations (66 total) + 22 Bespoke Amulets
    const health = await fetch(`${base}/api/health`).then((r) => r.json());
    assert.equal(health.status, 'ok');
    assert.equal(health.realmsCount, 22);
    assert.equal(health.stationsCount, 66);
    assert.equal(health.amuletsCatalogCount, 22);

    const realmsRes = await fetch(`${base}/api/realms`).then((r) => r.json());
    assert.equal(realmsRes.count, 22);
    for (const r of realmsRes.realms) {
      assert.equal(r.stations.length, 3, `Expected exactly 3 stations for ${r.id}`);
      assert(r.amuletSpec, `Expected bespoke amuletSpec for ${r.id}`);
    }

    // 1b. Perform Bespoke Yellow Jambhala Water-Pouring Puja -> Mint Printable Amulet SVG & HTML
    const ritualRes = await fetch(`${base}/api/realms/jambhala_wealth/stations/jw-2-water-puja/perform`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'smoke-user-1',
        pilgrimName: 'Lin Mei-Hua',
        dedication: 'Abundance shared generously with all beings',
      }),
    }).then((r) => r.json());
    assert.equal(ritualRes.triggerPayload.actionKey, 'pour_golden_jambhala_water');
    assert(ritualRes.blessedAmulet.serialNumber.startsWith('DHM-R14-'));

    const svgText = await fetch(`${base}${ritualRes.blessedAmulet.svgUrl}`).then((r) => r.text());
    assert(svgText.includes('<svg') && svgText.includes('Lin Mei-Hua'));

    const printHtml = await fetch(`${base}${ritualRes.blessedAmulet.printHtmlUrl}`).then((r) => r.text());
    assert(printHtml.includes('window.print()'));

    const vaultRes = await fetch(`${base}/api/amulets/vault/smoke-user-1`).then((r) => r.json());
    assert(vaultRes.count >= 1);

    // 2. Regional Schedule
    const sched = await fetch(`${base}/api/ceremonies/schedule?tz=Asia/Taipei`).then((r) => r.json());
    assert.equal(sched.regionTimeZone, 'Asia/Taipei');
    assert.equal(sched.allDailySlots.length, 4);

    // 3. Name Etiquette Moderation Rejects Spam
    const badOffer = await fetch(`${base}/api/offerings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'smoke-user-1',
        realmId: 'shakyamuni',
        patronName: 'https://spam-link.com',
        categoryLabel: 'Peace',
      }),
    });
    assert.equal(badOffer.status, 422);

    // 4. Valid Offering + Private Wish + Rejoice + Gift Lookup
    const goodOffer = await fetch(`${base}/api/offerings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'smoke-user-1',
        realmId: 'medicine_buddha',
        patronName: 'Lin Mei-Hua',
        categoryLabel: 'Healing & Longevity · 消災延壽',
        privateWish: 'Swift recovery for mother after surgery',
        isPersistent30d: true,
      }),
    }).then((r) => r.json());
    assert.equal(goodOffer.offering.patronName, 'Lin Mei-Hua');
    assert.equal(goodOffer.offering.danaUsd, 3.5);

    const rejoice = await fetch(`${base}/api/offerings/${goodOffer.offering.id}/rejoice`, { method: 'POST' }).then((r) =>
      r.json()
    );
    assert.equal(rejoice.rejoiceCount, 2);

    const gift = await fetch(`${base}/api/gifts/${goodOffer.offering.giftToken}`).then((r) => r.json());
    assert.equal(gift.gift.patron_name, 'Lin Mei-Hua');

    // 5. Subscription + Sky-Scroll Inclusion
    const sub = await fetch(`${base}/api/subscriptions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'smoke-user-1',
        tier: 'mandala_family',
        names: ['Lin Mei-Hua', 'Grandfather Lin'],
        regionTz: 'America/Los_Angeles',
      }),
    }).then((r) => r.json());
    assert.equal(sub.subscribedNames.length, 2);

    const scroll = await fetch(`${base}/api/ceremonies/medicine_buddha/sky-scroll`).then((r) => r.json());
    assert(scroll.ascendingNames.includes('Grandfather Lin'), 'Subscribed name must appear in Sky-Scroll');

    // 6. Deity Scripture Communion + Encrypted Continuity Memory + Sovereign Wipe
    const communion = await fetch(`${base}/api/deities/medicine_buddha/commune`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'smoke-user-1',
        query: 'My mother is recovering from surgery and I feel afraid.',
      }),
    }).then((r) => r.json());
    assert.equal(communion.isCrisisResponse, false);
    assert(communion.sutraSource.includes('Bhaiṣajyaguru'));
    assert(communion.memoryCount >= 1);

    const wipe = await fetch(`${base}/api/deities/memory/smoke-user-1`, { method: 'DELETE' }).then((r) => r.json());
    assert.equal(wipe.wiped, true);

    // 7. Natal Dharma Alignment + Full 22-Realm Affinity Ranking (1992-10-14 = Water Monkey -> Vairocana)
    const natal = await fetch(`${base}/api/alignment/reading`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'smoke-user-1',
        birthDate: '1992-10-14',
        birthHour: 20,
      }),
    }).then((r) => r.json());
    assert.equal(natal.reading.chineseZodiac.animal, 'Monkey');
    assert.equal(natal.reading.fiveElement.element, 'Water');
    assert.equal(natal.reading.lifelongGuardian.realmId, 'vairocana');
    assert.equal(natal.reading.prayHereMost.realmId, 'vairocana');
    assert.equal(natal.reading.full22RealmAffinityRanking.length, 22);
    assert.equal(natal.reading.full22RealmAffinityRanking[0].realmId, 'vairocana');
    assert.equal(natal.reading.dayOfWeekPosture.thaiName, 'Pang Pa Lelai');
    assert.equal(natal.reading.threeRealmPilgrimagePath.length, 3);

    const savedNatal = await fetch(`${base}/api/alignment/smoke-user-1`).then((r) => r.json());
    assert.equal(savedNatal.reading.lifelongGuardian.realmId, 'vairocana');

    // 8. Stripe Core Global Checkout Session (Cards, Apple/Google Pay, Alipay, WeChat Pay, Link)
    const checkout = await fetch(`${base}/api/payments/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'smoke-user-1',
        kind: 'offering_30d',
        realmId: 'jambhala_wealth',
      }),
    }).then((r) => r.json());
    assert(checkout.checkout.sessionId.startsWith('cs_'));
    assert(checkout.checkout.supportedPaymentMethods.includes('alipay'));
    assert(checkout.checkout.supportedPaymentMethods.includes('wechat_pay'));

    // 9. WebSocket Shard Handshake & Bell Broadcast
    const ws = new WebSocket(`ws://127.0.0.1:${addr.port}/ws/sanctuary?realm=shakyamuni&tz=UTC&userId=smoke-ws`);
    const welcome = await new Promise<Record<string, unknown>>((resolve, reject) => {
      ws.once('message', (d) => resolve(JSON.parse(d.toString())));
      ws.once('error', reject);
    });
    assert.equal(welcome.type, 'shard_welcome');
    ws.close();

    console.log('✅ All Dharmadhatu Backend tests passed (22 Realms, 66 Stations, 22 Printable Amulets, 22-Realm Birthday Affinity, Stripe Rails & WebSocket Shard)!');
  } finally {
    shardHub.close();
    httpServer.close();
  }
}

runSmokeTests().catch((err) => {
  console.error('❌ Smoke test failed:', err);
  process.exit(1);
});
