import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { type } = body;

  if (type === 'chat') {
    const { message } = body;
    const response = generateChatResponse(message);
    return NextResponse.json({ response });
  }

  if (type === 'diagnostics') {
    const { skinType, concerns, goals } = body;
    const analysis = generateAnalysis(skinType, concerns, goals);
    return NextResponse.json(analysis);
  }

  return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
}

function generateChatResponse(message: string): string {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('serum') || lowerMessage.includes('anti-aging') || lowerMessage.includes('wrinkle')) {
    return 'For anti-aging concerns, I highly recommend our Silver Veil Serum. It contains our proprietary Nano-Silver Complex and Hyaluronic Acid 4D that work at the molecular level to stimulate collagen production. For maximum results, pair it with our Quantum Retinal Elixir in your evening routine. Would you like me to create a complete anti-aging regimen?';
  }

  if (lowerMessage.includes('dry') || lowerMessage.includes('hydrat') || lowerMessage.includes('moistur')) {
    return 'For hydration, our Lunar Glow Moisturizer is a game-changer. Its Bio-Adaptive Complex delivers 72-hour hydration by creating an intelligent moisture barrier. I also recommend layering our Chrome Essence Toner underneath — it boosts absorption by 40%. Would you like to know more about our hydration lineup?';
  }

  if (lowerMessage.includes('sensitive') || lowerMessage.includes('red') || lowerMessage.includes('irritat')) {
    return 'Sensitive skin needs gentle yet effective ingredients. Our Chrome Essence Toner is formulated with Centella Asiatica and Beta-Glucan for soothing, while our Lunar Glow Moisturizer strengthens the skin barrier. Avoid retinals initially and focus on barrier repair. Would you like a sensitive-skin routine?';
  }

  if (lowerMessage.includes('routine') || lowerMessage.includes('morning') || lowerMessage.includes('night')) {
    return 'A complete HELLEIN SILVER routine includes: Morning — Platinum Cleansing Balm, Chrome Essence Toner, Silver Veil Serum, Lunar Glow Moisturizer, Helix SPF Shield. Evening — Double cleanse with Platinum Cleansing Balm, Chrome Essence Toner, Molecular Eye Complex, Quantum Retinal Elixir, Neural Night Mask (2-3x/week). Want me to customize this based on your skin type?';
  }

  if (lowerMessage.includes('ingredient') || lowerMessage.includes('what')) {
    return 'Our formulations use cutting-edge biotech ingredients: Nano-Silver Complex for antimicrobial defense, Hyaluronic Acid 4D for multi-layer hydration, Peptide Matrix VII for collagen stimulation, and Bio-Retinal Complex for gentle renewal. Each is engineered at the molecular level for maximum efficacy. Which ingredient would you like to learn more about?';
  }

  return 'Thank you for your question! As your HELLEIN SILVER skincare advisor, I can help you with product recommendations, ingredient education, routine building, and skin concern solutions. Our products are engineered at the molecular level using breakthrough biotech innovation. What specific skincare concern can I help you with today?';
}

function generateAnalysis(skinType: string, concerns: string[], goals: string[]) {
  return {
    skinProfile: `Your ${skinType.toLowerCase()} skin profile shows specific needs based on your ${concerns.length} identified concerns. Our AI analysis indicates strong potential for improvement through targeted molecular treatments focusing on ${goals.slice(0, 2).join(' and ').toLowerCase()}.`,
    overallScore: Math.floor(Math.random() * 15) + 72,
    morningRoutine: [
      { step: '1. Cleanse', product: 'Platinum Cleansing Balm', tip: 'Massage for 60 seconds to activate microemulsion technology' },
      { step: '2. Tone', product: 'Chrome Essence Toner', tip: 'Pat into damp skin for enhanced absorption' },
      { step: '3. Treat', product: 'Silver Veil Serum', tip: 'Apply 2-3 drops, press gently to aid penetration' },
      { step: '4. Moisturize', product: 'Lunar Glow Moisturizer', tip: 'Use upward strokes for lymphatic drainage support' },
      { step: '5. Protect', product: 'Helix SPF Shield', tip: 'Apply generously, reapply every 2 hours of sun exposure' },
    ],
    nightRoutine: [
      { step: '1. Double Cleanse', product: 'Platinum Cleansing Balm', tip: 'First pass removes SPF and makeup, second cleanses skin' },
      { step: '2. Tone', product: 'Chrome Essence Toner', tip: 'Prepares skin for maximum active ingredient absorption' },
      { step: '3. Eye Care', product: 'Molecular Eye Complex', tip: 'Use ring finger to gently pat around orbital bone' },
      { step: '4. Treatment', product: 'Quantum Retinal Elixir', tip: 'Start 2x weekly, gradually build to nightly application' },
      { step: '5. Overnight', product: 'Neural Night Mask', tip: 'Apply as final step 2-3x per week for intensive repair' },
    ],
    recommendations: [
      `Focus on ${concerns[0]?.toLowerCase() || 'skin health'} as your primary treatment target`,
      'Build a consistent routine before adding intensive treatments',
      'Always use SPF during the day, especially when using retinal products',
      `For your ${skinType.toLowerCase()} skin, consider the Neural Night Mask for overnight cellular renewal`,
    ],
  };
}
