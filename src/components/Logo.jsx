import ImageFallback from './ImageFallback';

/** Placeholder du logo : triangle navy, étoile jaune, « SNJK » et rappel du drapeau. */
export function LogoMark({ className = '', titre = 'Logo SNJK' }) {
  return (
    <svg viewBox="0 0 120 108" className={className} role="img" aria-label={titre}>
      <path d="M60 5 L115 103 H5 Z" fill="#0B0F4A" stroke="#FDB913" strokeWidth="6" strokeLinejoin="round" />
      <path
        d="M60 31 L63.82 40.74 L74.27 41.36 L66.18 48.01 L68.82 58.14 L60 52.5 L51.18 58.14 L53.82 48.01 L45.73 41.36 L56.18 40.74 Z"
        fill="#FDB913"
      />
      <text
        x="60"
        y="84"
        textAnchor="middle"
        fontFamily="Montserrat, Arial, sans-serif"
        fontWeight="900"
        fontSize="19"
        letterSpacing="1"
        fill="#FFFFFF"
      >
        SNJK
      </text>
      <rect x="36" y="90" width="16" height="4" fill="#1E8E3E" />
      <rect x="52" y="90" width="16" height="4" fill="#FDB913" />
      <rect x="68" y="90" width="16" height="4" fill="#E1251B" />
    </svg>
  );
}

/** Logo officiel (public/logo-snjk.png) avec repli automatique sur le placeholder SVG. */
export default function Logo({ className = '', eager = false }) {
  return (
    <ImageFallback
      src="/logo-snjk.png"
      alt="Logo du SNJK"
      loading={eager ? 'eager' : 'lazy'}
      className={className}
      imgClassName="object-contain"
      fallback={<LogoMark className="h-full w-full" />}
    />
  );
}
