import Stripe from 'stripe';
import { Region, STRIPE_ACCOUNTS } from '@/config/constants';

/**
 * Stripe integration with regional account support
 * Handles separate Stripe accounts for US and EU regions
 */

let stripeUS: Stripe | null = null;
let stripeEU: Stripe | null = null;

function getStripeInstance(region: Region): Stripe {
  if (region === 'us') {
    if (!stripeUS) {
      const secretKey = process.env.STRIPE_SECRET_KEY_US;
      if (!secretKey) {
        throw new Error('STRIPE_SECRET_KEY_US environment variable is not set');
      }
      stripeUS = new Stripe(secretKey, {
        apiVersion: '2025-10-29.clover',
      });
    }
    return stripeUS;
  } else {
    if (!stripeEU) {
      const secretKey = process.env.STRIPE_SECRET_KEY_EU;
      if (!secretKey) {
        throw new Error('STRIPE_SECRET_KEY_EU environment variable is not set');
      }
      stripeEU = new Stripe(secretKey, {
        apiVersion: '2025-10-29.clover',
      });
    }
    return stripeEU;
  }
}

export async function createCheckoutSession(
  region: Region,
  items: Array<{ product_id: string; name: string; price: number; quantity: number; supplier_sku?: string }>,
  successUrl: string,
  cancelUrl: string,
  customerEmail?: string,
  userId?: string
): Promise<Stripe.Checkout.Session> {
  const stripe = getStripeInstance(region);
  
  const lineItems = items.map((item) => ({
    price_data: {
      currency: region === 'us' ? 'usd' : 'eur',
      product_data: {
        name: item.name,
      },
      unit_amount: Math.round(item.price * 100), // Convert to cents
    },
    quantity: item.quantity,
  }));

  // Prepare items for metadata (include supplier_sku for fulfillment)
  const itemsForMetadata = items.map((item) => ({
    product_id: item.product_id,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
    supplier_sku: item.supplier_sku || '',
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: lineItems,
    mode: 'payment',
    success_url: successUrl,
    cancel_url: cancelUrl,
    customer_email: customerEmail,
    shipping_address_collection: {
      allowed_countries: region === 'us' ? ['US', 'CA'] : ['GB', 'IE', 'FR', 'DE', 'IT', 'ES', 'NL', 'BE', 'AT', 'PT', 'GR', 'SE', 'DK', 'FI', 'PL', 'CZ', 'HU', 'RO', 'BG', 'HR', 'SK', 'SI', 'LT', 'LV', 'EE', 'LU', 'MT', 'CY'],
    },
    metadata: {
      region,
      items: JSON.stringify(itemsForMetadata),
      ...(userId && { user_id: userId }),
    },
  });

  return session;
}

export async function retrieveCharge(region: Region, chargeId: string): Promise<Stripe.Charge> {
  const stripe = getStripeInstance(region);
  return stripe.charges.retrieve(chargeId);
}

export default getStripeInstance;

export async function createRefund(region: Region, chargeId: string, amount?: number): Promise<Stripe.Refund> {
  const stripe = getStripeInstance(region);
  
  const refundParams: Stripe.RefundCreateParams = {
    charge: chargeId,
  };
  
  if (amount) {
    refundParams.amount = Math.round(amount * 100);
  }
  
  return stripe.refunds.create(refundParams);
}

export function constructWebhookEvent(region: Region, payload: string | Buffer, signature: string): Stripe.Event {
  const stripe = getStripeInstance(region);
  const webhookSecret = region === 'us' 
    ? process.env.STRIPE_WEBHOOK_SECRET_US 
    : process.env.STRIPE_WEBHOOK_SECRET_EU;
  
  if (!webhookSecret) {
    throw new Error(`STRIPE_WEBHOOK_SECRET_${region.toUpperCase()} environment variable is not set`);
  }
  
  return stripe.webhooks.constructEvent(payload, signature, webhookSecret);
}

