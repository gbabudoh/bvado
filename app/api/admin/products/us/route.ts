import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Product from '@/lib/models/Product';
import { REGIONS } from '@/config/constants';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const {
      name,
      description,
      supplier_sku,
      category,
      tags = [],
      images = [],
      usd_price,
      cad_price,
      stock_level,
      is_active = true,
    } = body;

    // Validate required fields
    if (!name || !description || !supplier_sku || !usd_price || stock_level === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if product with same SKU exists
    const existingProduct = await Product.findOne({ supplier_sku });
    if (existingProduct) {
      // Update existing product with US regional data
      const usRegionalData = existingProduct.regional_data.find(
        (rd: any) => rd.region_code === REGIONS.US
      );

      if (usRegionalData) {
        // Update existing US data
        usRegionalData.price = usd_price;
        usRegionalData.stock_level = stock_level;
        usRegionalData.is_active = is_active;
      } else {
        // Add new US regional data
        existingProduct.regional_data.push({
          region_code: REGIONS.US,
          currency: 'USD',
          price: usd_price,
          stock_level,
          is_active,
        });
      }

      // Update common fields
      existingProduct.name = name;
      existingProduct.description = description;
      existingProduct.category = category || existingProduct.category;
      existingProduct.tags = tags.length > 0 ? tags : existingProduct.tags;
      existingProduct.images = images.length > 0 ? images : existingProduct.images;
      existingProduct.updated_at = new Date();

      await existingProduct.save();

      return NextResponse.json({
        success: true,
        product: existingProduct,
        message: 'Product updated with US regional data',
      });
    }

    // Create new product
    const newProduct = new Product({
      supplier_sku,
      name,
      description,
      images,
      category,
      tags,
      regional_data: [
        {
          region_code: REGIONS.US,
          currency: 'USD',
          price: usd_price,
          stock_level,
          is_active,
        },
      ],
      created_at: new Date(),
      updated_at: new Date(),
    });

    await newProduct.save();

    return NextResponse.json({
      success: true,
      product: newProduct,
      message: 'Product created successfully',
    });
  } catch (error: any) {
    console.error('Error creating/updating product:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create product' },
      { status: 500 }
    );
  }
}

