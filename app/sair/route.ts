import { NextResponse } from 'next/server';
import { fecharSessao } from '@/lib/auth';

export async function POST(req: Request) {
  await fecharSessao();
  return NextResponse.redirect(new URL('/', req.url), 303);
}
