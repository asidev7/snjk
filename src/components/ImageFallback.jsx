import { useState } from 'react';

// Mémorise le résultat par URL pour ne pas re-tester une image manquante à chaque rendu.
const statuts = new Map();

/**
 * Affiche `fallback` tant que l’image n’est pas chargée, et définitivement si elle
 * est introuvable (fichier pas encore déposé dans public/). Dès que l’image existe,
 * elle remplace le placeholder automatiquement.
 */
export default function ImageFallback(props) {
  return <ImageAvecRepli key={props.src || 'vide'} {...props} />;
}

function ImageAvecRepli({
  src,
  alt,
  fallback,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  ...rest
}) {
  const [statut, setStatut] = useState(() => (src ? statuts.get(src) ?? 'chargement' : 'erreur'));

  const regler = (valeur) => {
    statuts.set(src, valeur);
    setStatut(valeur);
  };

  if (statut === 'ok') {
    return (
      <img src={src} alt={alt} loading={loading} decoding="async" className={`${className} ${imgClassName}`} {...rest} />
    );
  }

  return (
    <div className={`relative ${className}`}>
      {fallback}
      {statut === 'chargement' && (
        <img
          src={src}
          alt=""
          aria-hidden="true"
          loading={loading}
          decoding="async"
          onLoad={(e) => regler(e.currentTarget.naturalWidth > 0 ? 'ok' : 'erreur')}
          onError={() => regler('erreur')}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
        />
      )}
    </div>
  );
}
