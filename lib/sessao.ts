import 'server-only';
import { redirect } from 'next/navigation';
import { lerSessao } from './auth';
import { planoDoUsuario } from './db';
import { PLANOS } from './plans';

/** Exige login nas páginas do painel. */
export async function exigirLogin(volta = '/painel') {
  const s = await lerSessao();
  if (!s) redirect(`/entrar?volta=${encodeURIComponent(volta)}`);
  const { plano, ate } = await planoDoUsuario(s.uid);
  return { ...s, plano: PLANOS[plano], ate };
}

export function urlBase(): string {
  const env = process.env.NEXT_PUBLIC_URL_BASE;
  if (process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  if (env) return env.replace(/\/$/, '');
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return 'http://localhost:3000';
}
