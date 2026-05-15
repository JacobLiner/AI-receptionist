import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const authUser = await getAuthUser(request);
  if (!authUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') ?? undefined;
  const from = searchParams.get('from');
  const to = searchParams.get('to');

  const where: Record<string, unknown> = { companyId: authUser.companyId };
  if (status) where.status = status;
  if (from || to) {
    where.startTime = {};
    if (from) (where.startTime as Record<string, Date>).gte = new Date(from);
    if (to) (where.startTime as Record<string, Date>).lte = new Date(to);
  }

  const appointments = await prisma.appointment.findMany({
    where,
    include: { lead: { select: { firstName: true, lastName: true, email: true, phone: true } } },
    orderBy: { startTime: 'asc' },
  });

  return NextResponse.json(appointments);
}

export async function POST(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request);
    const body = await request.json();
    const companyId = authUser?.companyId ?? body.companyId;

    if (!companyId) return NextResponse.json({ error: 'Company ID required' }, { status: 400 });
    if (!body.title || !body.startTime || !body.endTime) {
      return NextResponse.json({ error: 'title, startTime, endTime are required' }, { status: 400 });
    }

    const appointment = await prisma.appointment.create({
      data: {
        companyId,
        leadId: body.leadId,
        title: body.title,
        startTime: new Date(body.startTime),
        endTime: new Date(body.endTime),
        status: 'SCHEDULED',
        notes: body.notes,
      },
    });

    return NextResponse.json(appointment, { status: 201 });
  } catch (err) {
    console.error('[appointments POST]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
