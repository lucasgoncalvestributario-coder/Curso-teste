import {useState} from 'react';
import {FLEET_IMAGE_PATH, MODULES} from '../data/landingContent';

export function ModulesSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="treinamento"
      className="bg-[#090909] py-10 sm:py-14 border-b border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#FFC400] uppercase">
              O TREINAMENTO EM PDF
            </p>
            <h2 className="mt-1.5 font-display text-2xl leading-tight font-extrabold text-white uppercase sm:text-3xl">
              7 MÓDULOS PRÁTICOS E DIRETOS.
            </h2>
          </div>

          {!imageError && (
            <div className="hidden sm:block h-16 w-44 shrink-0 overflow-hidden rounded border border-white/15">
              <img
                src={FLEET_IMAGE_PATH}
                alt="Máquinas pesadas trabalhando em obra de terraplanagem"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>

        <ol className="mt-6 divide-y divide-white/10 rounded-lg border border-white/10 bg-[#171717]">
          {MODULES.map((mod) => (
            <li
              key={mod.number}
              className="flex items-start gap-4 px-4 py-3.5 sm:items-center sm:px-6"
            >
              <span className="font-mono text-sm font-bold text-[#FFC400] tabular-nums shrink-0 pt-0.5 sm:pt-0">
                {mod.number}
              </span>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                <h3 className="font-display text-lg font-bold text-white uppercase">
                  {mod.title}
                </h3>
                <span className="hidden text-neutral-600 sm:inline">·</span>
                <p className="text-xs text-[#D1D5DB] sm:text-sm">
                  {mod.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
