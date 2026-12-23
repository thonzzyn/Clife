export function contato(): string {
  return process.env.NEXT_PUBLIC_CONTATO_EMAIL || 'o e-mail de contato (a definir antes do lançamento)';
}
