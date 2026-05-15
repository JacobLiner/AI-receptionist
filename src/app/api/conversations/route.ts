import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const authUser = await getAuthUser(request);
  if (!authUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') ?? undefined;
  const channel = searchParams.get('channel') ?? undefined;
  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const limit = parseInt(searchParams.get('limit') ?? '20', 10);

  const where: Record<string, unknown> = { companyId: authUser.companyId };
  if (status) where.status = status;
  if (channel) where.channel = channel;

  const [conversations, total] = await Promise.all([
    prisma.conversation.findMany({
      where,
      include: {
        lead: { select: { firstName: true, lastName: true, email: true } },
        messages: { orderBy: { createdAt: 'desc' }, take: 1 },
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.conversation.count({ where }),
  ]);

  return NextResponse.json({ conversations, total });
}

export async function POST(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request);
    const body = await request.json();
    const companyId = authUser?.companyId ?? body.companyId;

    const conversation = await prisma.conversation.create({
      data: {
        companyId,
        leadId: body.leadId,
        channel: body.channel ?? 'CHAT',
        status: 'ACTIVE',
        transcript: [],
      },
    });

    return NextResponse.json(conversation, { status: 201 });
  } catch (err) {
    console.error('[conversations POST]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
