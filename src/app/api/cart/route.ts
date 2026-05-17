import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { action, items } = body;

  switch (action) {
    case 'sync':
      return NextResponse.json({ items: items || [], synced: true });

    case 'calculate':
      const subtotal = (items || []).reduce(
        (sum: number, item: { price: number; quantity: number }) => sum + item.price * item.quantity,
        0
      );
      const shipping = subtotal > 150 ? 0 : 12;
      const tax = subtotal * 0.08;
      const total = subtotal + shipping + tax;

      return NextResponse.json({
        subtotal,
        shipping,
        tax: Math.round(tax * 100) / 100,
        total: Math.round(total * 100) / 100,
      });

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}
