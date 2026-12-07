import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const existing = await prisma.libraryDocument.findUnique({
      where: { id: params.id },
      select: { id: true, isLocked: true },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    if (existing.isLocked) {
      return NextResponse.json({ error: 'Document is locked' }, { status: 403 });
    }

    const updated = await prisma.libraryDocument.update({
      where: { id: params.id },
      data: { downloads: { increment: 1 } },
      select: { id: true, downloads: true },
    });

    return NextResponse.json({ downloads: updated.downloads });
  } catch (error) {
    console.error('Increment Library Download Error:', error);
    return NextResponse.json(
      { error: 'Failed to increment download count' },
      { status: 500 }
    );
  }
}
