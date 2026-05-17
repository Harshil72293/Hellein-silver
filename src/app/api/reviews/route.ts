import { NextRequest, NextResponse } from 'next/server';

const mockReviews = [
  {
    id: '1',
    productId: '1',
    userName: 'Sophia L.',
    rating: 5,
    text: 'Absolutely transformative. My skin has never looked this radiant.',
    date: '2024-12-01',
    verified: true,
  },
  {
    id: '2',
    productId: '1',
    userName: 'James C.',
    rating: 5,
    text: 'The molecular technology is genuinely next-level. Worth every penny.',
    date: '2024-11-28',
    verified: true,
  },
  {
    id: '3',
    productId: '2',
    userName: 'Maria G.',
    rating: 4,
    text: 'Beautiful texture and amazing hydration. My new daily essential.',
    date: '2024-11-15',
    verified: true,
  },
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get('productId');

  if (productId) {
    return NextResponse.json(mockReviews.filter(r => r.productId === productId));
  }

  return NextResponse.json(mockReviews);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { productId, userName, rating, text } = body;

  if (!productId || !rating || !text) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const review = {
    id: `review_${Date.now()}`,
    productId,
    userName: userName || 'Anonymous',
    rating,
    text,
    date: new Date().toISOString().split('T')[0],
    verified: false,
  };

  return NextResponse.json(review, { status: 201 });
}
