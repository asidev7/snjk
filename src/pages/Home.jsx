import Hero from '../components/Hero';
import Theme from '../components/Theme';
import About from '../components/About';
import Objectifs from '../components/Objectifs';
import Programme from '../components/Programme';
import Intervenants from '../components/Intervenants';
import Chiffres from '../components/Chiffres';
import PartenairesPreview from '../components/PartenairesPreview';
import Affiche from '../components/Affiche';
import Lieu from '../components/Lieu';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import CTAFinal from '../components/CTAFinal';
import StickyMobileCTA from '../components/StickyMobileCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Theme />
      <About />
      <Objectifs />
      <Programme />
      <Intervenants />
      <Chiffres />
      <PartenairesPreview />
      <Affiche />
      <Lieu />
      <FAQ />
      <Contact />
      <CTAFinal />
      <StickyMobileCTA idObserve="accueil" />
    </>
  );
}
