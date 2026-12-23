'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { abrirSessao, conferirSenha, fecharSessao, hashSenha, normalizarEmail } from '@/lib/auth';
import { buscarUsuarioPorEmail, criarUsuario } from '@/lib/db';

export type EstadoForm = { erro?: string; email?: string; nome?: string };

const contaSchema = z.object({
  nome: z.string().trim().min(2, 'Diga seu nome.').max(80),
  email: z.string().trim().email('Esse e-mail não parece certo.').max(160),
  senha: z.string().min(8, 'A senha precisa de pelo menos 8 caracteres.').max(200),
  termos: z.literal('on', { error: 'Pra criar a conta, aceite os termos de uso.' }),
});

export async function criarConta(_: EstadoForm, form: FormData): Promise<EstadoForm> {
  const dados = {
    nome: String(form.get('nome') ?? ''),
    email: String(form.get('email') ?? ''),
    senha: String(form.get('senha') ?? ''),
    termos: form.get('termos') ?? undefined,
  };
  const r = contaSchema.safeParse(dados);
  if (!r.success) return { erro: r.error.issues[0]?.message, email: dados.email, nome: dados.nome };
  const u = await criarUsuario({ email: r.data.email, nome: r.data.nome, senhaHash: await hashSenha(r.data.senha) });
  if (!u) return { erro: 'Já existe uma conta com esse e-mail. Entre com a sua senha.', email: dados.email, nome: dados.nome };
  await abrirSessao({ uid: u.id, email: u.email, nome: u.nome });
  redirect('/painel/novo');
}

export async function entrar(_: EstadoForm, form: FormData): Promise<EstadoForm> {
  const email = normalizarEmail(String(form.get('email') ?? ''));
  const senha = String(form.get('senha') ?? '');
  const u = email ? await buscarUsuarioPorEmail(email) : null;
  if (!u || !(await conferirSenha(senha, u.senha))) {
    return { erro: 'E-mail ou senha não conferem.', email };
  }
  await abrirSessao({ uid: u.id, email: u.email, nome: u.nome });
  const destino = String(form.get('destino') ?? '');
  redirect(destino.startsWith('/painel') ? destino : '/painel');
}

export async function sair() {
  await fecharSessao();
  redirect('/');
}
