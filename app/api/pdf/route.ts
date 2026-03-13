import { NextRequest, NextResponse } from 'next/server';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const pdf = require('pdf-parse');

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ message: 'No file uploaded' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Parse PDF text
    const data = await pdf(buffer);
    
    return NextResponse.json({ 
      text: data.text,
      info: data.info,
      pages: data.numpages 
    });
  } catch (error: any) {
    console.error('PDF Parsing Error:', error);
    return NextResponse.json({ message: error.message || 'Failed to parse PDF' }, { status: 500 });
  }
}
