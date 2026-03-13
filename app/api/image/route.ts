import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ message: 'Prompt is required' }, { status: 400 });
    }

    // Using Pollinations.ai for free, fast image generation (zero config)
    const seed = Math.floor(Math.random() * 1000000);
    const imageUrl = `https://pollinations.ai/p/${encodeURIComponent(prompt)}?width=1024&height=1024&seed=${seed}`;

    return NextResponse.json({ imageUrl });
  } catch (error: any) {
    console.error('Image Generation Error:', error);
    return NextResponse.json({ message: 'Failed to generate image' }, { status: 500 });
  }
}
