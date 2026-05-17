import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { action, email, password, name } = body;

  switch (action) {
    case 'login':
      if (!email || !password) {
        return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
      }
      return NextResponse.json({
        user: {
          id: 'user_' + Date.now(),
          email,
          name: name || email.split('@')[0],
        },
        token: 'mock_token_' + Date.now(),
        message: 'Login successful. Connect Supabase for real authentication.',
      });

    case 'register':
      if (!email || !password) {
        return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
      }
      if (password.length < 8) {
        return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 });
      }
      return NextResponse.json({
        user: {
          id: 'user_' + Date.now(),
          email,
          name: name || email.split('@')[0],
        },
        message: 'Account created. Connect Supabase for real authentication.',
      }, { status: 201 });

    case 'logout':
      return NextResponse.json({ message: 'Logged out successfully' });

    default:
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const provider = searchParams.get('provider');

  if (provider === 'google') {
    return NextResponse.json({
      message: 'Google OAuth redirect. Connect Supabase Auth for real OAuth.',
      redirectUrl: '/auth/login',
    });
  }

  return NextResponse.json({ user: null });
}
