import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { chat, buildSystemPrompt, extractLeadInfo, detectIntent, analyzeSentiment } from '@/lib/ai';

export async function POST(request: NextRequest) {
  try {
    const authUser = await getAuthUser(request);
    const body = await request.json();
    const { message, conversationId, companyId: bodyCompanyId } = body;

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const companyId = authUser?.companyId ?? bodyCompanyId;
    if (!companyId) {
      return NextResponse.json({ error: 'Company ID is required' }, { status: 400 });
    }

    const company = await prisma.company.findUnique({ where: { id: companyId } });
    if (!company) {
      return NextResponse.json({ error: 'Company not found' }, { status: 404 });
    }

    let conversationWithMessages: Awaited<ReturnType<typeof prisma.conversation.findUnique>> & { messages?: { role: string; content: string }[] } | null = null;

    if (conversationId) {
      conversationWithMessages = await prisma.conversation.findUnique({
        where: { id: conversationId },
        include: { messages: { orderBy: { createdAt: 'asc' } } },
      }) as typeof conversationWithMessages;
    } else {
      const created = await prisma.conversation.create({
        data: { company: { connect: { id: companyId } }, channel: 'CHAT', status: 'ACTIVE', transcript: [] },
      });
      conversationWithMessages = { ...created, messages: [] };
    }

    if (!conversationWithMessages) {
      return NextResponse.json({ error: 'Conversation not found' }, { status: 404 });
    }

    await prisma.message.create({
      data: { conversationId: conversationWithMessages.id, role: 'USER', content: message },
    });

    const history = (conversationWithMessages.messages ?? []).map((m) => ({
      role: m.role.toLowerCase() as 'user' | 'assistant',
      content: m.content,
    }));

    history.push({ role: 'user', content: message });

    const systemPrompt = buildSystemPrompt(company);
    const aiResponse = await chat(history, systemPrompt);

    await prisma.message.create({
      data: { conversationId: conversationWithMessages.id, role: 'ASSISTANT', content: aiResponse },
    });

    const fullTranscript = history
      .map((m) => `${m.role === 'user' ? 'Customer' : 'AI'}: ${m.content}`)
      .join('\n');

    const [intent, sentiment] = await Promise.all([
      detectIntent(message),
      analyzeSentiment(message),
    ]);

    let leadInfo = null;
    if (history.length >= 6) {
      leadInfo = await extractLeadInfo(fullTranscript);
    }

    return NextResponse.json({
      conversationId: conversationWithMessages.id,
      response: aiResponse,
      intent,
      sentiment,
      leadInfo,
    });
  } catch (err) {
    console.error('[chat]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
