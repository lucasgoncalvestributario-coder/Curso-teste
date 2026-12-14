import {ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {FAQ_ITEMS} from '../data/landingContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  function toggleItem(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="duvidas"
      className="bg-[#171717] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#FFC400] uppercase">
          DÚVIDAS RÁPIDAS
        </p>
        <h2 className="mt-1.5 font-display text-2xl leading-tight font-extrabold text-white uppercase sm:text-3xl">
          PERGUNTAS FREQUENTES
        </h2>

        <div className="mt-5 divide-y divide-white/10 rounded-lg border border-white/10 bg-[#090909]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.03] sm:px-5"
                >
                  <span className="text-sm font-semibold text-white sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#FFC400] transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="px-4 pb-4 text-xs leading-relaxed text-[#D1D5DB] sm:px-5 sm:text-sm"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
