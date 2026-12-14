export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090909]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-6 px-4 sm:h-16 sm:px-6">
        <a
          href="#capa"
          className="font-display text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC400]"
        >
          Do Certificado ao Primeiro Emprego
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
            href="#duvidas"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FFC400]"
          >
            Dúvidas
          </a>
        </nav>
      </div>
    </header>
  );
}
