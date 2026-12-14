import {
  Calendar,
  CheckSquare,
  FileSpreadsheet,
  MessageCircle,
} from 'lucide-react';
import {BONUS_MATERIALS, type BonusMaterial} from '../data/landingContent';

function renderBonusIcon(iconName: BonusMaterial['iconName']) {
  const cls = 'h-4 w-4 text-[#FFC400]';
  switch (iconName) {
    case 'file-spreadsheet':
      return <FileSpreadsheet className={cls} aria-hidden="true" />;
    case 'message-circle':
      return <MessageCircle className={cls} aria-hidden="true" />;
    case 'check-square':
      return <CheckSquare className={cls} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={cls} aria-hidden="true" />;
  }
}

export function MaterialsSection() {
  return (
    <section
      id="extras"
      className="bg-[#171717] py-10 sm:py-14 border-b border-white/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#FFC400] uppercase">
          MATERIAIS EXTRAS INCLUSOS
        </p>
        <h2 className="mt-1.5 font-display text-2xl leading-tight font-extrabold text-white uppercase sm:text-3xl">
          FERRAMENTAS PARA APLICAR NA PRÁTICA.
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BONUS_MATERIALS.map((item) => (
            <div
              key={item.id}
              className="rounded-md border border-white/10 bg-[#090909] p-4 transition-colors duration-150 hover:border-[#FFC400]/50"
            >
              <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded bg-[#171717] border border-white/10">
                {renderBonusIcon(item.iconName)}
              </div>
              <h3 className="font-display text-lg font-bold text-white uppercase">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#D1D5DB]">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
