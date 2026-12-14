import {ArrowRight} from 'lucide-react';
import {useEffect, useState} from 'react';
import {CAKTO_CHECKOUT_URL} from '../constants/checkout';
import {PRODUCT_PRICE} from '../data/landingContent';

export function MobileFloatingCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 360);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-white/15 bg-[#090909]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="leading-tight">
          <p className="font-mono text-xs font-bold text-[#FFC400] tabular-nums">
            R$ {PRODUCT_PRICE}
          </p>
          <p className="text-[11px] text-neutral-300">Guia em PDF · Imediato</p>
        </div>

        <a
          href={CAKTO_CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#FFC400] px-4 py-2 text-xs font-extrabold tracking-wide text-[#090909] uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#FFB000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC400]"
        >
          <span>Garantir Guia</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
