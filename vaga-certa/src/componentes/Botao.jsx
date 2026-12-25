/* Um botão, dois pesos: cheio (verde) e escuro. Com href vira link, sem href vira botão. */
const ESTILO = {
  cheio:
    'bg-verde text-obsidiana shadow-[inset_0_-3px_0_#0a8f63] hover:bg-menta active:translate-y-px active:shadow-[inset_0_-1px_0_#0a8f63]',
  escuro:
    'bg-marinho text-white shadow-[inset_0_-3px_0_#000] hover:bg-risca active:translate-y-px active:shadow-[inset_0_-1px_0_#000]',
};

const TAMANHO = {
  grande: 'min-h-15 px-7 text-[1.18rem]',
  medio: 'min-h-13 px-6 text-[1.05rem]',
  pequeno: 'min-h-11 px-4 text-[.98rem]',
};

export function Botao({ href, peso = 'cheio', tamanho = 'medio', className = '', children, ...resto }) {
  const classes = `inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl text-center leading-tight font-bold whitespace-nowrap transition-[background-color,transform,box-shadow] duration-150 ${ESTILO[peso]} ${TAMANHO[tamanho]} ${className}`;
  return href ? (
    <a href={href} className={classes} {...resto}>{children}</a>
  ) : (
    <button type="button" className={classes} {...resto}>{children}</button>
  );
}
