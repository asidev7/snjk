import { Suspense, lazy, useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Partenaires from './pages/Partenaires';
import NotFound from './pages/NotFound';

// Chargée à part : les visiteurs ne téléchargent jamais le code de l’admin.
const Admin = lazy(() => import('./pages/Admin'));

const mouvementReduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Gère le défilement : ancre (#programme) → section, changement de page → haut de page.
function ScrollManager() {
  const { pathname, search, hash, key } = useLocation();
  const precedent = useRef(null);

  useEffect(() => {
    const avant = precedent.current;
    precedent.current = { pathname, search, hash };

    // Premier affichage : on ne bouge que pour un lien direct vers une ancre (/#programme).
    if (!avant && !hash) return undefined;
    // Simple changement de filtre (?categorie=…) : on reste où l’on est.
    if (avant && avant.pathname === pathname && avant.hash === hash && avant.search !== search) return undefined;

    const fluide = avant && avant.pathname === pathname && !mouvementReduit();

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const minuteur = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: fluide ? 'smooth' : 'auto' });
      }, 0);
      return () => clearTimeout(minuteur);
    }
    window.scrollTo({ top: 0, behavior: fluide ? 'smooth' : 'instant' });
    return undefined;
  }, [pathname, search, hash, key]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();

  if (pathname.startsWith('/admin')) {
    return (
      <Suspense fallback={null}>
        <Admin />
      </Suspense>
    );
  }

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-snjk-yellow focus:px-5 focus:py-3 focus:font-bold focus:text-snjk-navy"
      >
        Aller au contenu
      </a>
      <ScrollManager />
      <Navbar />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/partenaires" element={<Partenaires />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
