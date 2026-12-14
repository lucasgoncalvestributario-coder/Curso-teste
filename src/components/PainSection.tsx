import {Briefcase, Compass, FileText} from 'lucide-react';
import {useState} from 'react';
import {PAIN_IMAGE_PATH, PAIN_POINTS, type PainPoint} from '../data/landingContent';

function renderIcon(iconName: PainPoint['iconName']) {
  const cls = 'h-4 w-4 text-[#FFC400]';
  switch (iconName) {
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
    case 'file-text':
      return <FileText className={cls} aria-hidden="true" />;
  }
}

export function PainSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="problema"
      className="bg-[#171717] py-10 sm:py-14 border-b border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            {!imageError && (
              <div className="aspect-[16/10] overflow-hidden rounded-lg border border-white/10 bg-[#090909]">
                <img
                  src={PAIN_IMAGE_PATH}
                  alt="Operador com capacete e colete em canteiro de obras"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            )}
          </div>

          <div className="md:col-span-7">
            <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#FFC400] uppercase">
              O PROBLEMA
            </p>
            <h2 className="mt-1.5 font-display text-2xl leading-tight font-extrabold text-white uppercase sm:text-3xl">
              TERMINOU O CURSO, MAS NÃO SABE COMO CONSEGUIR A PRIMEIRA VAGA?
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PAIN_POINTS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-md border border-white/10 bg-[#090909] p-4"
                >
                  <div className="mb-2 flex h-8 w-8 items-center justify-center rounded bg-[#171717] border border-white/10">
                    {renderIcon(item.iconName)}
                  </div>
                  <h3 className="font-display text-base font-bold text-white uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#D1D5DB]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
