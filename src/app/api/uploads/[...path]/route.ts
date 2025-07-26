// app/api/uploads/[...path]/route.ts
import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';
import { stat } from 'fs/promises';

export async function GET(
  request: Request,
  param: { 
    params: Promise<{ path: string[] }>
  }
) {
  
  const params = await param.params

  try {
    // Correct path construction - use 'public/uploads' if that's where you store images
    const filePath = join(process.cwd(), 'public', 'uploads', ...params.path);
    
    // Verify file exists and is accessible
    if (!existsSync(filePath)) {
      throw new Error('File not found');
    }

    // Verify it's actually an image file
    const fileStats = await stat(filePath);
    if (fileStats.size === 0) {
      throw new Error('Empty file');
    }

    const file = await readFile(filePath);
    const contentType = getContentType(filePath);
    
    return new NextResponse(file, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    // Return a proper image placeholder if the image is missing
    const placeholderPath = join(process.cwd(), 'public', 'image-placeholder.png');
    const placeholder = await readFile(placeholderPath);
    
    return new NextResponse(placeholder, {
      status: 404,
      headers: {
        'Content-Type': 'image/png',
      },
    });
  }
}

function getContentType(filePath: string) {
  const extension = filePath.split('.').pop()?.toLowerCase();
  switch (extension) {
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    case 'png':
      return 'image/png';
    case 'webp':
      return 'image/webp';
    default:
      return 'image/*';
  }
}