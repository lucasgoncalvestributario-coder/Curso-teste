import {FaqSection} from './components/FaqSection';
import {HeroSection} from './components/HeroSection';
import {MaterialsSection} from './components/MaterialsSection';
import {MobileFloatingCta} from './components/MobileFloatingCta';
import {ModulesSection} from './components/ModulesSection';
import {Navbar} from './components/Navbar';
import {OfferSection} from './components/OfferSection';
import {PainSection} from './components/PainSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <Navbar />
      <main>
        <HeroSection />
        <PainSection />
        <ModulesSection />
        <MaterialsSection />
        <OfferSection />
        <FaqSection />
      </main>
      <footer className="border-t border-white/10 bg-[#090909] py-6 pb-20 text-center text-xs text-neutral-500 md:pb-6">
        <div className="mx-auto max-w-5xl px-4">
          <p className="font-semibold text-neutral-300">
            Do Certificado ao Primeiro Emprego · Produto 100% digital em PDF
          </p>
          <p className="mt-1">
            © {new Date().getFullYear()} Todos os direitos reservados. Material
            educacional sem promessa de contratação.
          </p>
        </div>
      </footer>
      <MobileFloatingCta />
    </div>
  );
}
