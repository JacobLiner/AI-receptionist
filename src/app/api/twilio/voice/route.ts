import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const from = formData.get('From') as string;
  const callSid = formData.get('CallSid') as string;

  console.log(`[twilio/voice] Incoming call from ${from}, SID: ${callSid}`);

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://nexacorp.ai';

  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Joanna" language="en-US">
    Welcome to NEXACORP. I'm your AI receptionist. I'm here to help you with any questions, schedule appointments, or connect you with the right team. How can I assist you today?
  </Say>
  <Gather input="speech" action="${appUrl}/api/twilio/gather" method="POST" speechTimeout="auto" language="en-US">
    <Say voice="Polly.Joanna">Please go ahead and speak. I'm listening.</Say>
  </Gather>
  <Say voice="Polly.Joanna">I didn't catch that. Let me connect you with one of our specialists.</Say>
  <Dial>
    <Number>${process.env.TWILIO_PHONE_NUMBER ?? ''}</Number>
  </Dial>
</Response>`;

  return new NextResponse(twiml, {
    status: 200,
    headers: { 'Content-Type': 'text/xml' },
  });
}
