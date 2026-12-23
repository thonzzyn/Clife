'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { criarConta, entrar, type EstadoForm } from '@/app/conta-acoes';

export function FormCriarConta() {
  const [estado, acao, pendente] = useActionState<EstadoForm, FormData>(criarConta, {});
  return (
    <form action={acao} noValidate>
      {estado.erro && <p className="erro" role="alert">{estado.erro}</p>}
      <div className="campo">
        <label htmlFor="nome">Seu nome</label>
        <input id="nome" name="nome" autoComplete="name" defaultValue={estado.nome} required />
      </div>
      <div className="campo">
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="email" defaultValue={estado.email} required />
        <p className="ajuda">Use o mesmo e-mail que você vai usar se assinar um plano.</p>
      </div>
      <div className="campo">
        <label htmlFor="senha">Senha</label>
        <input id="senha" name="senha" type="password" autoComplete="new-password" minLength={8} required />
        <p className="ajuda">Pelo menos 8 caracteres.</p>
      </div>
      <div className="campo">
        <label style={{ fontWeight: 500, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <input type="checkbox" name="termos" style={{ width: 'auto', marginTop: 5 }} required />
          <span>
            Li e aceito os <Link href="/termos" target="_blank">termos de uso</Link> e a{' '}
            <Link href="/privacidade" target="_blank">política de privacidade</Link>.
          </span>
        </label>
      </div>
      <button className="botao" type="submit" disabled={pendente} style={{ width: '100%' }}>
        {pendente ? 'Criando a conta…' : 'Criar conta grátis'}
      </button>
      <p className="texto-suave" style={{ marginTop: 16 }}>
        Já tem conta? <Link href="/entrar">Entrar</Link>
      </p>
    </form>
  );
}

export function FormEntrar({ destino }: { destino?: string }) {
  const [estado, acao, pendente] = useActionState<EstadoForm, FormData>(entrar, {});
  return (
    <form action={acao} noValidate>
      {estado.erro && <p className="erro" role="alert">{estado.erro}</p>}
      <input type="hidden" name="destino" value={destino ?? ''} />
      <div className="campo">
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="email" defaultValue={estado.email} required />
      </div>
      <div className="campo">
        <label htmlFor="senha">Senha</label>
        <input id="senha" name="senha" type="password" autoComplete="current-password" required />
      </div>
      <button className="botao" type="submit" disabled={pendente} style={{ width: '100%' }}>
        {pendente ? 'Entrando…' : 'Entrar'}
      </button>
      <p className="texto-suave" style={{ marginTop: 16 }}>
        Ainda não tem conta? <Link href="/criar-conta">Criar conta grátis</Link>
      </p>
    </form>
  );
}
