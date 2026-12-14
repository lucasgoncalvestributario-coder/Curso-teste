import {ArrowUpRight} from 'lucide-react';
import {CAKTO_CHECKOUT_URL} from '../constants/checkout';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090909]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-6 px-4 sm:h-16 sm:px-6">
        <a
          href="#capa"
          className="font-display text-base font-extrabold tracking-wide text-white uppercase whitespace-nowrap shrink-0 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC400]"
        >
          Certificado ao Emprego
        </a>

        <nav
          aria-label="Navegação"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#D1D5DB]"
        >
          <a
            href="#problema"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FFC400]"
          >
            O Problema
          </a>
          <a
            href="#treinamento"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FFC400]"
          >
            Módulos
          </a>
          <a
            href="#extras"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FFC400]"
          >
            Materiais
          </a>
          <a
            href="#oferta"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FFC400]"
          >
            Oferta
          </a>
          <a
            href="#duvidas"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FFC400]"
          >
            Dúvidas
          </a>
        </nav>

        <a
          href={CAKTO_CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1 rounded-md bg-[#FFC400] px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-[#090909] uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#FFB000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC400]"
        >
          <span>Comprar · R$ 59</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
