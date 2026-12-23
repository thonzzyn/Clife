/** Preço sempre terminando em ,99: 47 -> 47,99; 47,9 -> 47,99; 0 ou inválido -> null. */
export function precoNoventaENove(valor: number | null | undefined): number | null {
  if (valor == null || !Number.isFinite(valor) || valor <= 0) return null;
  const inteiro = Math.floor(valor);
  return Math.round((inteiro + 0.99) * 100) / 100;
}

/** Lê "R$ 47,90", "47.9", "47" e devolve número. */
export function lerPreco(texto: string | null | undefined): number | null {
  if (!texto) return null;
  const limpo = texto.replace(/[^\d,.]/g, '');
  if (!limpo) return null;
  // "1.234,56" -> 1234.56 ; "47,90" -> 47.90 ; "47.90" -> 47.90
  let normal = limpo;
  if (limpo.includes(',')) normal = limpo.replace(/\./g, '').replace(',', '.');
  const n = Number.parseFloat(normal);
  return Number.isFinite(n) ? n : null;
}

export function reais(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
