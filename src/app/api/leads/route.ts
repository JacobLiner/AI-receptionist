import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const authUser = await getAuthUser(request);
  if (!authUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') ?? undefined;
  const source = searchParams.get('source') ?? undefined;
  const search = searchParams.get('search') ?? undefined;
  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const limit = parseInt(searchParams.get('limit') ?? '20', 10);
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = { companyId: authUser.companyId };
  if (status) where.status = status;
  if (source) where.source = source;
  if (search) {
    where.OR = [
      { firstName: { contains: search, mode: 'insensitive' } },
      { lastName: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { businessName: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [leads, total] = await Promise.all([
    prisma.lead.findMany({ where, skip, take: limit, orderBy: { createdAt: 'desc' } }),
    prisma.lead.count({ where }),
  ]);

  return NextResponse.json({ leads, total, page, pages: Math.ceil(total / limit) });
}

export async function POST(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request);
    const body = await request.json();

    const companyId = authUser?.companyId ?? body.companyId;
    if (!companyId) return NextResponse.json({ error: 'Company ID required' }, { status: 400 });

    const lead = await prisma.lead.create({
      data: {
        companyId,
        firstName: body.firstName ?? '',
        lastName: body.lastName ?? '',
        email: body.email,
        phone: body.phone,
        businessName: body.businessName,
        businessType: body.businessType,
        budget: body.budget,
        timeline: body.timeline,
        message: body.message,
        source: body.source ?? 'CHAT',
        status: 'NEW',
        score: body.score ?? 50,
      },
    });

    return NextResponse.json(lead, { status: 201 });
  } catch (err) {
    console.error('[leads POST]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
