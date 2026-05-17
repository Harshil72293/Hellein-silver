import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  const orders = [
    { id: 'HS-2024-001', date: '2024-12-15', status: 'Delivered', total: 480, items: 2 },
    { id: 'HS-2024-002', date: '2024-11-28', status: 'Delivered', total: 285, items: 1 },
    { id: 'HS-2024-003', date: '2024-11-10', status: 'Delivered', total: 690, items: 3 },
  ];

  return NextResponse.json(orders);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { items, shippingAddress, paymentMethodId } = body;

  if (!items || items.length === 0) {
    return NextResponse.json({ error: 'No items in order' }, { status: 400 });
  }

  const order = {
    id: `HS-${Date.now()}`,
    items,
    shippingAddress,
    paymentMethodId,
    status: 'Processing',
    createdAt: new Date().toISOString(),
    total: items.reduce(
      (sum: number, item: { price: number; quantity: number }) => sum + item.price * item.quantity,
      0
    ),
  };

  return NextResponse.json(order, { status: 201 });
}
