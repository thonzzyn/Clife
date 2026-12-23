'use client';

import { useActionState } from 'react';
import { publicarPagina, trocarLink, type EstadoAcao } from './acoes';

export function BotaoPublicar({ id }: { id: string }) {
  const [estado, acao, pendente] = useActionState<EstadoAcao>(publicarPagina.bind(null, id), {});
  return (
    <form action={acao}>
      {estado.erro && <p className="erro" role="alert">{estado.erro}</p>}
      <button className="botao" type="submit" disabled={pendente}>
        {pendente ? 'Publicando…' : 'Publicar página'}
      </button>
    </form>
  );
}

export function FormLink({ id, atual }: { id: string; atual: string }) {
  const [estado, acao, pendente] = useActionState<EstadoAcao, FormData>(trocarLink.bind(null, id), {});
  return (
    <form action={acao} className="campo" style={{ marginBottom: 0 }}>
      <label htmlFor="link">Link de compra</label>
      <p className="ajuda">Checkout (Hotmart, Kiwify, Perfect Pay, Mercado Pago) ou WhatsApp com DDD.</p>
      <div className="linha-acoes">
        <input id="link" name="link" defaultValue={atual} placeholder="https://… ou 71 99999-9999" style={{ flex: 1, minWidth: 220 }} />
        <button className="botao vazado" type="submit" disabled={pendente}>
          {pendente ? 'Salvando…' : 'Salvar link'}
        </button>
      </div>
      {estado.erro && <p className="erro" role="alert" style={{ marginTop: 10 }}>{estado.erro}</p>}
      {estado.ok && <p className="sucesso" role="status" style={{ marginTop: 10 }}>{estado.ok}</p>}
    </form>
  );
}
