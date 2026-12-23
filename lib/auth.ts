import 'server-only';
import { scrypt as _scrypt, randomBytes, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';

const scrypt = promisify(_scrypt) as (s: string, salt: Buffer, len: number) => Promise<Buffer>;

export async function hashSenha(senha: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await scrypt(senha, salt, 64);
  return `scrypt$${salt.toString('base64')}$${hash.toString('base64')}`;
}

export async function conferirSenha(senha: string, guardado: string): Promise<boolean> {
  const [tipo, saltB64, hashB64] = guardado.split('$');
  if (tipo !== 'scrypt' || !saltB64 || !hashB64) return false;
  const esperado = Buffer.from(hashB64, 'base64');
  const hash = await scrypt(senha, Buffer.from(saltB64, 'base64'), esperado.length);
  return hash.length === esperado.length && timingSafeEqual(hash, esperado);
}

export function normalizarEmail(email: string): string {
  return email.trim().toLowerCase();
}

/** Id estável do usuário: derivado do e-mail, sem expor o e-mail em caminhos. */
export function idDoEmail(email: string): string {
  return createHash('sha256').update(normalizarEmail(email)).digest('hex').slice(0, 32);
}

const COOKIE = 'lj_sessao';
const DIAS = 30;

function segredo(): Uint8Array {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) {
    if (process.env.NODE_ENV === 'production' && process.env.VERCEL) {
      throw new Error('AUTH_SECRET não configurado.');
    }
    return new TextEncoder().encode('segredo-local-de-desenvolvimento-nao-usar-em-producao');
  }
  return new TextEncoder().encode(s);
}

export type Sessao = { uid: string; email: string; nome: string };

export async function abrirSessao(s: Sessao) {
  const token = await new SignJWT({ email: s.email, nome: s.nome })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(s.uid)
    .setIssuedAt()
    .setExpirationTime(`${DIAS}d`)
    .sign(segredo());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production' && process.env.COOKIE_INSEGURO !== '1',
    sameSite: 'lax',
    path: '/',
    maxAge: DIAS * 24 * 60 * 60,
  });
}

export async function fecharSessao() {
  (await cookies()).delete(COOKIE);
}

export async function lerSessao(): Promise<Sessao | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, segredo(), { algorithms: ['HS256'] });
    if (!payload.sub || typeof payload.email !== 'string') return null;
    return { uid: payload.sub, email: payload.email, nome: typeof payload.nome === 'string' ? payload.nome : '' };
  } catch {
    return null;
  }
}
