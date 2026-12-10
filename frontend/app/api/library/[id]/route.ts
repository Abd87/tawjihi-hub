import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import jwt from 'jsonwebtoken';

function verifyAdminOrTeacher(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) return null;
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) return null;
    const token = authHeader.split(' ')[1];
    const decoded: any = jwt.verify(token, secret);
    if (decoded.role !== 'ADMIN' && decoded.role !== 'TEACHER') return null;
    return decoded;
  } catch {
    return null;
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = verifyAdminOrTeacher(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const data: any = {};
    if (typeof body.isLocked === 'boolean') data.isLocked = body.isLocked;
    if (body.price !== undefined) data.price = Math.max(0, Number(body.price) || 0);

    const updated = await prisma.libraryDocument.update({
      where: { id: params.id },
      data,
    });

    return NextResponse.json({ document: updated });
  } catch (error) {
    console.error('Update Library Document Error:', error);
    return NextResponse.json({ error: 'Failed to update document' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = verifyAdminOrTeacher(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await prisma.libraryDocument.delete({
      where: { id: params.id }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete Library Document Error:', error);
    return NextResponse.json({ error: 'Failed to delete document' }, { status: 500 });
  }
}
