import { useEffect, useRef, useState } from 'react';

/** Fait apparaître son contenu (fondu + translation) quand il entre à l’écran. */
export default function Reveal({ as: Balise = 'div', delai = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          setVisible(true);
          observateur.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );
    observateur.observe(el);
    return () => observateur.disconnect();
  }, []);

  return (
    <Balise
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delai ? { ...style, transitionDelay: `${delai}ms` } : style}
      {...rest}
    >
      {children}
    </Balise>
  );
}
