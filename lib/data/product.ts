import Product, { IProduct, ProductLean } from '@/lib/models/Product';
import { Region } from '@/config/constants';
import connectDB from '@/lib/db';

/**
 * Data access layer for Products
 * Handles regional filtering and queries
 */

export async function getFeaturedProducts(region: Region, limit: number = 8): Promise<ProductLean[]> {
  await connectDB();
  
  return Product.find({
    'regional_data.region_code': region,
    'regional_data.is_active': true,
    'regional_data.stock_level': { $gt: 0 },
  })
    .limit(limit)
    .sort({ createdAt: -1 })
    .lean() as unknown as ProductLean[];
}

export async function getProductBySlug(slug: string, region: Region): Promise<ProductLean | null> {
  await connectDB();
  
  // In a real implementation, you'd have a slug field or generate it from name
  // For now, we'll search by name or ID
  const product = await Product.findById(slug).lean() as unknown as ProductLean | null;
  
  if (!product) return null;
  
  // Check if product is available in the requested region
  const regionalData = product.regional_data.find(
    (rd) => rd.region_code === region && rd.is_active
  );
  
  if (!regionalData) return null;
  
  return product;
}

export async function getProductsByCategory(
  category: string,
  region: Region,
  limit: number = 20
): Promise<ProductLean[]> {
  await connectDB();
  
  return Product.find({
    category,
    'regional_data.region_code': region,
    'regional_data.is_active': true,
  })
    .limit(limit)
    .sort({ createdAt: -1 })
    .lean() as unknown as ProductLean[];
}

export async function getAllProducts(
  region: Region,
  options: {
    category?: string;
    search?: string;
    sortBy?: 'newest' | 'price-low' | 'price-high' | 'name' | 'name-desc';
    minPrice?: number;
    maxPrice?: number;
    tags?: string[];
    inStock?: boolean;
    limit?: number;
    skip?: number;
  } = {}
): Promise<{ products: ProductLean[]; total: number }> {
  await connectDB();
  
  const { 
    category, 
    search, 
    sortBy = 'newest', 
    minPrice,
    maxPrice,
    tags = [],
    inStock,
    limit = 20, 
    skip = 0 
  } = options;
  
  // Build query
  const query: any = {
    'regional_data.region_code': region,
    'regional_data.is_active': true,
  };
  
  if (category) {
    query.category = category;
  }
  
  if (search) {
    query.$text = { $search: search };
  }
  
  if (tags.length > 0) {
    query.tags = { $in: tags };
  }
  
  if (inStock) {
    query['regional_data.stock_level'] = { $gt: 0 };
  }
  
  // Price filtering needs to be done after fetching due to nested structure
  // We'll filter in memory for now, but could use aggregation pipeline for better performance
  
  // Build sort
  let sort: any = {};
  switch (sortBy) {
    case 'newest':
      sort = { createdAt: -1 };
      break;
    case 'price-low':
      sort = { 'regional_data.price': 1 };
      break;
    case 'price-high':
      sort = { 'regional_data.price': -1 };
      break;
    case 'name':
      sort = { name: 1 };
      break;
    case 'name-desc':
      sort = { name: -1 };
      break;
  }
  
  let products = await Product.find(query)
    .sort(sort)
    .lean() as unknown as ProductLean[];
  
  // Filter by price range (in memory)
  if (minPrice !== undefined || maxPrice !== undefined) {
    products = products.filter((product) => {
      const regionalData = product.regional_data.find((rd) => rd.region_code === region);
      if (!regionalData) return false;
      
      const price = regionalData.price;
      if (minPrice !== undefined && price < minPrice) return false;
      if (maxPrice !== undefined && price > maxPrice) return false;
      return true;
    });
  }
  
  const total = products.length;
  
  // Apply pagination after filtering
  products = products.slice(skip, skip + limit);
  
  return { products, total };
}

export async function getProductCategories(region: Region): Promise<string[]> {
  await connectDB();
  
  const products = await Product.find({
    'regional_data.region_code': region,
    'regional_data.is_active': true,
  })
    .select('category')
    .lean();
  
  const categories = [...new Set(products.map((p: any) => p.category).filter(Boolean))];
  return categories.sort();
}

export async function getProductTags(region: Region): Promise<string[]> {
  await connectDB();
  
  const products = await Product.find({
    'regional_data.region_code': region,
    'regional_data.is_active': true,
  })
    .select('tags')
    .lean();
  
  const allTags = products.flatMap((p: any) => p.tags || []);
  const uniqueTags = [...new Set(allTags)];
  return uniqueTags.sort();
}

export async function getPriceRange(region: Region): Promise<{ min: number; max: number }> {
  await connectDB();
  
  const products = await Product.find({
    'regional_data.region_code': region,
    'regional_data.is_active': true,
  })
    .select('regional_data')
    .lean();
  
  const prices: number[] = [];
  products.forEach((p: any) => {
    const regionalData = p.regional_data.find((rd: any) => rd.region_code === region);
    if (regionalData && regionalData.price) {
      prices.push(regionalData.price);
    }
  });
  
  if (prices.length === 0) {
    return { min: 0, max: 1000 };
  }
  
  return {
    min: Math.floor(Math.min(...prices)),
    max: Math.ceil(Math.max(...prices)),
  };
}

export async function searchProducts(
  query: string,
  region: Region,
  limit: number = 20
): Promise<ProductLean[]> {
  await connectDB();
  
  return Product.find({
    $text: { $search: query },
    'regional_data.region_code': region,
    'regional_data.is_active': true,
  })
    .limit(limit)
    .sort({ score: { $meta: 'textScore' } })
    .lean() as unknown as ProductLean[];
}

export async function getProductById(productId: string): Promise<ProductLean | null> {
  await connectDB();
  
  return Product.findById(productId).lean() as unknown as ProductLean | null;
}

export async function getRegionalPrice(product: ProductLean | IProduct, region: Region): Promise<number | null> {
  const regionalData = product.regional_data.find((rd) => rd.region_code === region);
  return regionalData?.price || null;
}
