import {BOUTIQUE} from '@/data/boutique';

export function Crest({size = 34}: {size?: number}) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="2" y="2" width="44" height="44" stroke="#C6A15B" />
      <rect x="5.5" y="5.5" width="37" height="37" stroke="#C6A15B" strokeWidth="0.75" opacity="0.75" />
      <text x="24" y="30" textAnchor="middle" fill="#C6A15B" fontFamily="Marcellus, Georgia, serif" fontSize="17">
        {BOUTIQUE.monogram}
      </text>
    </svg>
  );
}
