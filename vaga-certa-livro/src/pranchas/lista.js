const modulos = import.meta.glob('./P*.jsx', { eager: true });
export const PRANCHAS = Object.keys(modulos).sort().map((c) => ({ n: Number(c.match(/P(\d+)/)[1]), titulo: modulos[c].titulo, fundo: modulos[c].fundo, Desenho: modulos[c].default }));
