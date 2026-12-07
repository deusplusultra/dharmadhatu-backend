import crypto from 'node:crypto';

export interface StripeCheckoutIntent {
  mode: 'payment' | 'subscription';
  userId: string;
  itemName: string;
  amountUsd: number;
  currency?: string;
  successUrl: string;
  cancelUrl: string;
  metadata: Record<string, string>;
}

export interface StripeCheckoutResult {
  provider: 'stripe_live' | 'stripe_dev_simulation';
  sessionId: string;
  checkoutUrl: string;
  supportedPaymentMethods: string[];
  danaAllocationUsd: number;
}

const GLOBAL_PAYMENT_METHODS = ['card', 'alipay', 'wechat_pay', 'link'];

/**
 * Creates a Stripe Checkout Session supporting Cards, Apple Pay, Google Pay,
 * Alipay, WeChat Pay, and Link. Falls back cleanly to a deterministic dev-preview
 * checkout session when STRIPE_SECRET_KEY is not configured in local dev.
 */
export async function createStripeCheckoutSession(intent: StripeCheckoutIntent): Promise<StripeCheckoutResult> {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const danaAllocationUsd = Number((intent.amountUsd * 0.125).toFixed(2));

  if (!secretKey) {
    const simId = `cs_dev_${crypto.randomBytes(10).toString('hex')}`;
    return {
      provider: 'stripe_dev_simulation',
      sessionId: simId,
      checkoutUrl: `${intent.successUrl}${intent.successUrl.includes('?') ? '&' : '?'}session_id=${simId}&sim=1`,
      supportedPaymentMethods: [...GLOBAL_PAYMENT_METHODS, 'apple_pay', 'google_pay'],
      danaAllocationUsd,
    };
  }

  const form = new URLSearchParams();
  form.append('mode', intent.mode);
  form.append('success_url', intent.successUrl);
  form.append('cancel_url', intent.cancelUrl);
  form.append('client_reference_id', intent.userId);
  form.append('line_items[0][quantity]', '1');
  form.append('line_items[0][price_data][currency]', (intent.currency || 'usd').toLowerCase());
  form.append('line_items[0][price_data][unit_amount]', String(Math.round(intent.amountUsd * 100)));
  form.append('line_items[0][price_data][product_data][name]', intent.itemName);

  if (intent.mode === 'subscription') {
    form.append('line_items[0][price_data][recurring][interval]', 'month');
  } else {
    // Cards, Apple Pay, Google Pay, Alipay, WeChat Pay, Link
    form.append('payment_method_types[0]', 'card');
    form.append('payment_method_types[1]', 'alipay');
    form.append('payment_method_types[2]', 'wechat_pay');
    form.append('payment_method_types[3]', 'link');
    form.append('payment_method_options[wechat_pay][client]', 'web');
  }

  for (const [k, v] of Object.entries(intent.metadata)) {
    form.append(`metadata[${k}]`, v);
  }

  const resp = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: form.toString(),
  });

  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(`Stripe Checkout error (${resp.status}): ${text}`);
  }

  const json = (await resp.json()) as { id: string; url: string };
  return {
    provider: 'stripe_live',
    sessionId: json.id,
    checkoutUrl: json.url,
    supportedPaymentMethods: [...GLOBAL_PAYMENT_METHODS, 'apple_pay', 'google_pay'],
    danaAllocationUsd,
  };
}

/**
 * Verifies Stripe-Signature HMAC-SHA256 webhook header without requiring heavy external SDKs.
 */
export function verifyStripeWebhookSignature(
  rawBody: string,
  signatureHeader: string | undefined,
  webhookSecret: string
): boolean {
  if (!signatureHeader) return false;
  const parts = Object.fromEntries(
    signatureHeader.split(',').map((kv) => {
      const [k, v] = kv.split('=');
      return [k?.trim(), v?.trim()];
    })
  );
  const timestamp = parts.t;
  const v1 = parts.v1;
  if (!timestamp || !v1) return false;

  const expected = crypto
    .createHmac('sha256', webhookSecret)
    .update(`${timestamp}.${rawBody}`)
    .digest('hex');

  const a = Buffer.from(v1);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
