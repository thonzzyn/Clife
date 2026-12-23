import Link from 'next/link';

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="largura">
        <span>Lança Já, feito em Lauro de Freitas, Bahia.</span>
        <nav aria-label="Rodapé">
          <Link href="/planos">Planos</Link>
          <Link href="/termos">Termos de uso</Link>
          <Link href="/privacidade">Privacidade</Link>
        </nav>
      </div>
    </footer>
  );
}
