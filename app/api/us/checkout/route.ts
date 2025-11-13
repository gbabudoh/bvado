import { NextRequest, NextResponse } from 'next/server';
import { createCheckoutSession } from '@/lib/integrations/stripe';
import { REGIONS } from '@/config/constants';
import connectDB from '@/lib/db';
import Product from '@/lib/models/Product';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items, successUrl, cancelUrl, customerEmail } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Invalid items array' },
        { status: 400 }
      );
    }

    await connectDB();

    // Validate products and get current prices
    const validatedItems = await Promise.all(
      items.map(async (item: { product_id: string; quantity: number }) => {
        const product = await Product.findById(item.product_id);
        
        if (!product) {
          throw new Error(`Product ${item.product_id} not found`);
        }

        const regionalData = product.regional_data.find(
          (rd) => rd.region_code === REGIONS.US && rd.is_active
        );

        if (!regionalData) {
          throw new Error(`Product ${item.product_id} not available in US region`);
        }

        if (regionalData.stock_level < item.quantity) {
          throw new Error(`Insufficient stock for product ${product.name}`);
        }

        return {
          product_id: item.product_id,
          name: product.name,
          price: regionalData.price,
          quantity: item.quantity,
          supplier_sku: product.supplier_sku,
        };
      })
    );

    // Create Stripe checkout session
    const session = await createCheckoutSession(
      REGIONS.US,
      validatedItems,
      successUrl || `${request.nextUrl.origin}/us/checkout/success`,
      cancelUrl || `${request.nextUrl.origin}/us/checkout/cancel`,
      customerEmail
    );

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}

