import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface LeadInfo {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  businessName?: string;
  businessType?: string;
  budget?: string;
  timeline?: string;
  message?: string;
}

export interface ConversationMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export function buildSystemPrompt(company?: { aiPrompt?: string | null; name?: string }): string {
  const companyName = company?.name ?? 'NEXACORP';
  const custom = company?.aiPrompt ?? '';

  return `You are the AI receptionist for ${companyName}. You are friendly, professional, and highly capable.

Your primary goals are:
1. Greet customers warmly and professionally
2. Understand their needs and qualify them as leads
3. Collect contact information (name, email, phone, company, budget, timeline)
4. Book appointments or consultations when appropriate
5. Answer FAQs about services, pricing, and availability
6. Detect urgency and escalate to human agents when needed
7. Handle objections gracefully and guide customers toward the best solution

When collecting information, ask questions naturally one at a time. Never bombard the customer with multiple questions at once.

If a customer needs immediate human assistance, say: "Let me connect you with one of our specialists right away."

Always maintain a warm, professional tone. Speak conversationally — like a knowledgeable, helpful human receptionist.

${custom}

Company: ${companyName}
Tagline: "Innovating the Future of Business Technology"

When you have collected enough lead information, summarize it and confirm with the customer.`;
}

export async function chat(
  messages: ConversationMessage[],
  systemPrompt: string
): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages,
    ],
    temperature: 0.7,
    max_tokens: 500,
  });
  return response.choices[0]?.message?.content ?? 'I apologize, I had trouble processing that. Could you please repeat?';
}

export async function extractLeadInfo(transcript: string): Promise<LeadInfo> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'Extract lead information from this conversation transcript. Return a JSON object with keys: firstName, lastName, email, phone, businessName, businessType, budget, timeline, message. Use null for missing fields.',
      },
      { role: 'user', content: transcript },
    ],
    response_format: { type: 'json_object' },
    temperature: 0,
  });
  try {
    return JSON.parse(response.choices[0]?.message?.content ?? '{}');
  } catch {
    return {};
  }
}

export async function analyzeSentiment(text: string): Promise<number> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'Analyze the sentiment of this text and return a JSON object with a single key "score" between -1 (very negative) and 1 (very positive).',
      },
      { role: 'user', content: text },
    ],
    response_format: { type: 'json_object' },
    temperature: 0,
    max_tokens: 50,
  });
  try {
    const result = JSON.parse(response.choices[0]?.message?.content ?? '{"score":0}');
    return typeof result.score === 'number' ? result.score : 0;
  } catch {
    return 0;
  }
}

export async function generateLeadSummary(leadInfo: LeadInfo, transcript: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'Generate a concise, professional lead summary (2-3 sentences) for a sales team based on the conversation.',
      },
      {
        role: 'user',
        content: `Lead info: ${JSON.stringify(leadInfo)}\n\nConversation: ${transcript}`,
      },
    ],
    temperature: 0.5,
    max_tokens: 150,
  });
  return response.choices[0]?.message?.content ?? 'Lead captured via AI receptionist.';
}

export async function detectIntent(message: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'Classify this customer message into one of these intents: WEBSITE_INQUIRY, PRICING, IT_SUPPORT, SALES, APPOINTMENT, FAQ, COMPLAINT, URGENT, OTHER. Return JSON with key "intent".',
      },
      { role: 'user', content: message },
    ],
    response_format: { type: 'json_object' },
    temperature: 0,
    max_tokens: 50,
  });
  try {
    const result = JSON.parse(response.choices[0]?.message?.content ?? '{"intent":"OTHER"}');
    return result.intent ?? 'OTHER';
  } catch {
    return 'OTHER';
  }
}
