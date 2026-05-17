import { NextRequest, NextResponse } from 'next/server';
import { products, getProductsByCategory, getProductBySlug } from '@/utils/products';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const slug = searchParams.get('slug');

  if (slug) {
    const product = getProductBySlug(slug);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json(product);
  }

  if (category) {
    return NextResponse.json(getProductsByCategory(category));
  }

  return NextResponse.json(products);
}
