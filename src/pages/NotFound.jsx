import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LogoMark } from '../components/Logo';
import JySeraiButton from '../components/JySeraiButton';

export default function NotFound() {
  useEffect(() => {
    const titrePrecedent = document.title;
    document.title = 'Page introuvable – SNJK 2026';
    return () => {
      document.title = titrePrecedent;
    };
  }, []);

  return (
    <section className="flex min-h-[80vh] items-center pb-16 pt-28">
      <div className="container-snjk flex flex-col items-center text-center">
        <LogoMark className="h-28 w-32" />
        <p className="mt-6 text-7xl font-black text-snjk-red">404</p>
        <h1 className="mt-2 text-2xl font-black uppercase sm:text-3xl">
          Cette page <span className="surligne">n’existe pas</span>
        </h1>
        <p className="mt-4 max-w-md text-snjk-navy/80">
          Le lien est peut-être incomplet. Retourne à l’accueil pour découvrir le programme du SNJK 2026.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-outline px-6 py-3.5">
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            Retour à l’accueil
          </Link>
          <JySeraiButton />
        </div>
      </div>
    </section>
  );
}
