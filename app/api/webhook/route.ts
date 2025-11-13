import { NextRequest, NextResponse } from 'next/server';
import { constructWebhookEvent } from '@/lib/integrations/stripe';
import { placeDropshipOrder } from '@/lib/integrations/dropship';
import connectDB from '@/lib/db';
import OrderUS from '@/lib/models/OrderUS';
import OrderEU from '@/lib/models/OrderEU';
import Product from '@/lib/models/Product';
import Stripe from 'stripe';
import { REGIONS } from '@/config/constants';

/**
 * Unified webhook handler for Stripe and Dropshipping events
 */
export async function POST(request: NextRequest) {
  const signature = request.headers.get('stripe-signature');
  const regionHeader = request.headers.get('x-bvado-region') || request.headers.get('x-stripe-region');
  
  if (!signature) {
    // Handle non-Stripe webhooks (dropshipping, etc.)
    return NextResponse.json({ received: true });
  }

  try {
    const body = await request.text();
    
    // Determine region from header or webhook metadata
    // Default to US if not specified
    const region = (regionHeader as 'us' | 'eu') || REGIONS.US;
    
    const event = constructWebhookEvent(region, body, signature);

    await connectDB();

    // Handle Stripe events
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      
      // Retrieve payment intent to get charge ID
      let chargeId: string | null = null;
      
      if (session.payment_intent) {
        const getStripeInstance = (await import('@/lib/integrations/stripe')).default;
        const stripe = getStripeInstance(region);
        const paymentIntent = await stripe.paymentIntents.retrieve(
          session.payment_intent as string
        );
        chargeId = typeof paymentIntent.latest_charge === 'string' 
          ? paymentIntent.latest_charge 
          : paymentIntent.latest_charge?.id || null;
      }

      if (!chargeId && session.payment_status === 'paid') {
        // Fallback: use session ID as reference if charge ID unavailable
        chargeId = session.id;
      }

      if (!chargeId) {
        console.error('No charge ID found in session');
        return NextResponse.json({ received: true });
      }

      // Parse shipping address
      let shippingAddress: any = {};
      if (session.shipping_details?.address) {
        shippingAddress = {
          full_name: session.shipping_details.name || '',
          address_line1: session.shipping_details.address.line1 || '',
          address_line2: session.shipping_details.address.line2 || undefined,
          city: session.shipping_details.address.city || '',
          state: session.shipping_details.address.state || '',
          postal_code: session.shipping_details.address.postal_code || '',
          country: session.shipping_details.address.country || '',
        };
      } else if (session.metadata?.shipping_address) {
        try {
          shippingAddress = JSON.parse(session.metadata.shipping_address);
        } catch {
          // Invalid JSON, use empty object
        }
      }

      // Parse items from metadata
      let items: any[] = [];
      if (session.metadata?.items) {
        try {
          items = JSON.parse(session.metadata.items);
        } catch {
          // Invalid JSON, use empty array
        }
      }

      // Create order in appropriate collection
      const mongoose = await import('mongoose');
      const orderData: any = {
        stripe_charge_id: chargeId,
        order_date: new Date(),
        total_amount: session.amount_total ? session.amount_total / 100 : 0,
        shipping_address: shippingAddress,
        items: items,
        fulfillment: {
          status: 'pending' as const,
        },
        currency: region === REGIONS.US ? ('USD' as const) : ('EUR' as const),
      };

      // Add user_id if available
      if (session.metadata?.user_id) {
        orderData.user_id = new mongoose.Types.ObjectId(session.metadata.user_id);
      }

      if (region === REGIONS.US) {
        const order = new OrderUS(orderData);
        await order.save();

        // Initiate dropshipping fulfillment
        if (order.items.length > 0) {
          const dropshipResult = await placeDropshipOrder(
            'spocket', // TODO: Get from product or config
            {
              supplier_sku: order.items[0].supplier_sku,
              quantity: order.items[0].quantity,
              shipping_address: order.shipping_address,
              customer_email: session.customer_email || '',
            }
          );

          if (dropshipResult.success && dropshipResult.supplier_order_id) {
            order.fulfillment = {
              status: 'processing',
              dropshipping_partner: 'spocket',
              supplier_order_id: dropshipResult.supplier_order_id,
              tracking_number: dropshipResult.tracking_number,
            };
            await order.save();
          }
        }
      } else {
        const order = new OrderEU(orderData);
        await order.save();

        // Similar dropshipping logic for EU
        if (order.items.length > 0) {
          const dropshipResult = await placeDropshipOrder(
            'spocket',
            {
              supplier_sku: order.items[0].supplier_sku,
              quantity: order.items[0].quantity,
              shipping_address: order.shipping_address,
              customer_email: session.customer_email || '',
            }
          );

          if (dropshipResult.success && dropshipResult.supplier_order_id) {
            order.fulfillment = {
              status: 'processing',
              dropshipping_partner: 'spocket',
              supplier_order_id: dropshipResult.supplier_order_id,
              tracking_number: dropshipResult.tracking_number,
            };
            await order.save();
          }
        }
      }
    }

    // Handle charge refunded event
    if (event.type === 'charge.refunded') {
      const charge = event.data.object as Stripe.Charge;
      
      // Update order status
      if (region === REGIONS.US) {
        await OrderUS.updateOne(
          { stripe_charge_id: charge.id },
          { 'fulfillment.status': 'cancelled' }
        );
      } else {
        await OrderEU.updateOne(
          { stripe_charge_id: charge.id },
          { 'fulfillment.status': 'cancelled' }
        );
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }
}

