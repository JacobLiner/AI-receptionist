import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { hashPassword, signJWT, generateApiKey } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, companyName } = await request.json();

    if (!email || !password || !name || !companyName) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    if (password.length < 8) {
      return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (existing) {
      return NextResponse.json({ error: 'Email already registered' }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);
    const apiKey = generateApiKey();

    const company = await prisma.company.create({
      data: {
        name: companyName,
        plan: 'STARTER',
        apiKey,
        aiPrompt: '',
        users: {
          create: {
            email: email.toLowerCase(),
            name,
            passwordHash,
            role: 'ADMIN',
          },
        },
      },
      include: { users: true },
    });

    const user = company.users[0];

    const token = signJWT({
      userId: user.id,
      email: user.email,
      role: user.role,
      companyId: company.id,
    });

    return NextResponse.json(
      {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          company: { id: company.id, name: company.name, plan: company.plan },
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('[auth/register]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
