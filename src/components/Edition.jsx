/** « 4ᵉ édition » → 4<sup>e</sup> édition (rendu propre quelle que soit la police). */
export default function Edition({ texte }) {
  const m = String(texte ?? '').match(/^(\d+)\s*(ʳᵉ|ᵉ|ème|eme|re|er|e)\s*(.*)$/i);
  if (!m) return texte;
  const suffixe = /^(ʳᵉ|re)$/i.test(m[2]) ? 're' : m[2].toLowerCase() === 'er' ? 'er' : 'e';
  return (
    <>
      {m[1]}
      <sup>{suffixe}</sup> {m[3]}
    </>
  );
}
