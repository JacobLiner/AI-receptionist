import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const authUser = await getAuthUser(request);
  if (!authUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const lead = await prisma.lead.findFirst({
    where: { id: params.id, companyId: authUser.companyId },
    include: {
      conversations: { include: { messages: { orderBy: { createdAt: 'asc' } } } },
      appointments: true,
    },
  });

  if (!lead) return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
  return NextResponse.json(lead);
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const authUser = await getAuthUser(request);
  if (!authUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const body = await request.json();
    const lead = await prisma.lead.updateMany({
      where: { id: params.id, companyId: authUser.companyId },
      data: body,
    });

    if (lead.count === 0) return NextResponse.json({ error: 'Lead not found' }, { status: 404 });

    const updated = await prisma.lead.findUnique({ where: { id: params.id } });
    return NextResponse.json(updated);
  } catch (err) {
    console.error('[leads PATCH]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const authUser = await getAuthUser(request);
  if (!authUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const deleted = await prisma.lead.deleteMany({
    where: { id: params.id, companyId: authUser.companyId },
  });

  if (deleted.count === 0) return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
  return NextResponse.json({ success: true });
}
