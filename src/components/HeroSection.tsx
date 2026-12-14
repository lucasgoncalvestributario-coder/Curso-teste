import {ArrowRight, BookOpen, Smartphone} from 'lucide-react';
import {useState} from 'react';
import {CAKTO_CHECKOUT_URL} from '../constants/checkout';
import {HERO_IMAGE_PATH} from '../data/landingContent';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="capa"
      className="relative overflow-hidden bg-[#090909] border-b border-white/10"
    >
      {/* Background image with transparency and cinematic vignette */}
      {!imageError && (
        <img
          src={HERO_IMAGE_PATH}
          alt="Escavadeira hidráulica em operação em obra de terraplanagem"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
      )}

      {/* Vignette + directional contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(9,9,9,0.28)_0%,rgba(9,9,9,0.88)_75%,rgba(9,9,9,0.98)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/45 to-[#090909]/80"
      />

      <div className="relative mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-20 lg:py-24">
        <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#FFC400] uppercase">
          Treinamento para Operadores de Máquinas Pesadas
        </p>

        <h1 className="mx-auto mt-3 max-w-3xl font-display text-[clamp(2rem,4.6vw,3.35rem)] leading-[1.06] font-extrabold text-white">
          Terminou o curso, mas não sabe como conseguir a{' '}
          <span className="text-[#FFC400]">primeira vaga?</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#E5E7EB] sm:text-lg">
          O guia prático digital <strong className="font-semibold text-white">Do Certificado ao Primeiro Emprego</strong> ensina operadores iniciantes a montar o currículo certo, abordar empresas do setor e se preparar para entrevistas, mesmo sem experiência anterior.
        </p>

        <div className="mt-8 flex justify-center">
          <a
            href={CAKTO_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-glow inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#FFC400] px-8 py-4 text-center text-sm font-bold tracking-wide text-[#090909] uppercase transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FFB000] active:translate-y-0 sm:w-auto sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC400]"
          >
            <span>Quero conquistar minha primeira vaga</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#D1D5DB] sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-4 w-4 text-[#FFC400]" aria-hidden="true" />
            <span>7 módulos práticos</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Smartphone className="h-4 w-4 text-[#FFC400]" aria-hidden="true" />
            <span>100% digital para ler no celular</span>
          </span>
        </div>
      </div>
    </section>
  );
}
