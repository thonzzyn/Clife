import { PLANOS } from '../conteudo.js';
import { useOferta } from '../estado.jsx';

/* Pílula ligada ao plano: trocar aqui troca na página inteira. */
export function SeletorPlano({ nome, className = '' }) {
  const { plano, setPlano } = useOferta();
  return (
    <fieldset className={`relative grid shrink-0 grid-cols-2 rounded-[11px] bg-ardosia p-1 text-[.95rem] font-semibold text-white ring-1 ring-risca ${className}`}>
      <legend className="sr-only">Plano escolhido</legend>
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-lg bg-menta transition-transform duration-200 ${plano === 'premium' ? 'translate-x-full' : ''}`}
      />
      {Object.entries(PLANOS).map(([id, { curto }]) => (
        <label key={id} className="relative grid min-h-9 cursor-pointer place-items-center rounded-lg px-2 sm:px-3.5 transition-colors has-checked:text-obsidiana has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-verde">
          <input type="radio" name={nome} value={id} checked={plano === id} onChange={() => setPlano(id)} className="sr-only" />
          {curto}
        </label>
      ))}
    </fieldset>
  );
}
