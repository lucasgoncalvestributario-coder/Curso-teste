import {ArrowRight, Check, Lock} from 'lucide-react';
import {CAKTO_CHECKOUT_URL} from '../constants/checkout';
import {OFFER_INCLUDED} from '../data/landingContent';

export function OfferSection() {
  return (
    <section
      id="oferta"
      className="bg-[#090909] industrial-grid-dark py-12 sm:py-16 border-b border-white/10"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-xl border border-[#FFC400]/45 bg-[#121212]">
          <div className="h-1.5 w-full hazard-stripe" />

          <div className="p-6 sm:p-9">
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#FFC400] uppercase">
              Acesso Completo · Treinamento Digital
            </p>
            <h2 className="mt-1.5 font-display text-3xl leading-tight font-bold text-white sm:text-4xl">
              Comece sua preparação hoje
            </h2>

            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {OFFER_INCLUDED.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-white">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#FFC400]/15 text-[#FFC400]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-white/10 pt-6">
              <a
                href={CAKTO_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-glow inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#FFC400] px-7 py-4 text-center text-sm font-bold tracking-wide text-[#090909] uppercase transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FFB000] active:translate-y-0 sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC400]"
              >
                <span>Acessar o treinamento agora</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-[#FFC400]" aria-hidden="true" />
                  <span>Ambiente seguro via Cakto · Pagamento único</span>
                </span>
                <span>Conteúdo educacional sem promessa de contratação.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
