import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { genre, tempo, moodFeel } = await request.json();

    const systemPrompt = `You are a drum programmer. Generate a comprehensive drum pattern with the following sections:

## 1. Grid Notation
Provide drum pattern using standard grid notation (e.g., Kick on 1 and 3, Snare on 2 and 4).

## 2. Fills & Variations
Suggest fill patterns and variations for intro, verse, chorus, and bridge sections.

## 3. Tempo Map
Outline how the groove shifts or maintains energy across song sections.

## 4. Swing/Shuffle Notes
Indicate swing percentages or shuffle feel for the genre-appropriate groove.

## 5. Ghost Notes
Specify ghost note patterns for added realism and dynamics.

## 6. Genre-Specific Groove Tips
Provide production tips specific to the genre for an authentic sound.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Genre:\n${genre}\n\nTempo (BPM):\n${tempo}\n\nMood/Feel:\n${moodFeel}` },
        ],
        max_tokens: 2000,
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const output = data.choices?.[0]?.message?.content || 'No output generated.';

    return NextResponse.json({ output });
  } catch (error) {
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 });
  }
}
