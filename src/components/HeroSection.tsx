import {ArrowRight, FileText, Smartphone} from 'lucide-react';
import {useState} from 'react';
import {CAKTO_CHECKOUT_URL} from '../constants/checkout';
import {HERO_IMAGE_PATH, PRODUCT_PRICE} from '../data/landingContent';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="capa"
      className="relative bg-[#090909] industrial-grid-dark border-b border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#FFC400] uppercase">
              GUIA EM PDF · MÁQUINAS PESADAS
            </p>

            <h1 className="mt-2.5 font-display text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[0.98] font-extrabold text-white uppercase">
              DO CERTIFICADO AO{' '}
              <span className="text-[#FFC400]">PRIMEIRO EMPREGO.</span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
              O passo a passo direto para montar seu currículo, abordar empresas e
              buscar sua primeira vaga, mesmo sem experiência.
            </p>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-xs font-mono uppercase text-neutral-400">
                Investimento único:
              </span>
              <span className="font-display text-3xl font-extrabold text-[#FFC400] tabular-nums">
                R$ {PRODUCT_PRICE}
              </span>
            </div>

            <div className="mt-4">
              <a
                href={CAKTO_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-glow inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-md bg-[#FFC400] px-6 py-3.5 text-center text-sm font-extrabold tracking-wide text-[#090909] uppercase transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FFB000] active:translate-y-0 sm:w-auto sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC400]"
              >
                <span>QUERO GARANTIR MEU GUIA</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-neutral-300">
              <span className="inline-flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5 text-[#FFC400]" aria-hidden="true" />
                <span>7 módulos em PDF</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-[#FFC400]" aria-hidden="true" />
                <span>Acesso imediato no celular</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/15 bg-[#171717]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Escavadeira hidráulica em obra de terraplanagem"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-6 text-center text-sm text-neutral-400">
                  Escavadeira Hidráulica em Operação
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-1 w-full hazard-stripe"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
