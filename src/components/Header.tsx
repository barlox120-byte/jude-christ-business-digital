import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_INFO_URL, WHATSAPP_PAY_URL } from '../data/siteData';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#accueil');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.href.slice(1));

    const updateFromScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);

      const marker = y + 140;
      let current = '#accueil';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateFromScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-30 px-4 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-[1200px] mx-auto h-15 sm:h-16 pl-3.5 sm:pl-4.5 pr-2.5 sm:pr-3 rounded-2xl flex items-center justify-between gap-4 border transition-all duration-300 ${
          scrolled
            ? 'bg-white/96 backdrop-blur-xl border-[#d4ddf0] shadow-[0_14px_34px_rgba(11,17,30,0.1)]'
            : 'bg-white/90 backdrop-blur-lg border-[#e4e9f5] shadow-[0_10px_28px_rgba(15,94,204,0.08)]'
        }`}
      >
        <a
          href="#accueil"
          onClick={closeMenu}
          className="inline-flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-4"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg jc-cobalt-bg text-white text-[12px] sm:text-[13px] font-extrabold tracking-tight flex items-center justify-center shadow-[0_4px_12px_rgba(15,94,204,0.28)]"
          >
            JC
          </span>
          <span className="jc-serif italic font-medium text-[23px] sm:text-[25px] leading-none text-[#0b111e] tracking-[-0.01em] whitespace-nowrap">
            Jude Christ
          </span>
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-2 rounded-lg text-[13.5px] font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-2 ${
                  isActive
                    ? 'text-[#0f5ecc] bg-[#eef5ff]'
                    : 'text-[#272727] hover:text-[#0f5ecc] hover:bg-[#f4f8ff]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-[#0099ff]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={WHATSAPP_PAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#0b111e] hover:bg-[#0f5ecc] text-white text-[13.5px] font-semibold px-4.5 lg:px-5 h-10 lg:h-10.5 shadow-[0_6px_16px_rgba(11,17,30,0.16)] transition-all duration-200 active:scale-95 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-2"
          >
            <span>Rejoindre</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            className="lg:hidden w-10 h-10 sm:w-11 sm:h-11 inline-flex items-center justify-center rounded-xl bg-white border border-[#dde3f0] text-[#0b111e] shadow-[0_4px_12px_rgba(11,17,30,0.06)] hover:border-[#0099ff] hover:text-[#0f5ecc] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-2"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden max-w-[1200px] mx-auto flex justify-end mt-2.5">
          <nav
            id="main-nav"
            aria-label="Navigation mobile"
            className="pointer-events-auto w-full max-w-[300px] rounded-2xl border border-[#dbe3f2] bg-white/98 backdrop-blur-xl p-3 shadow-[0_18px_45px_rgba(11,17,30,0.16)]"
          >
            <div className="grid gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive ? 'page' : undefined}
                    className={`py-2.5 px-3 rounded-xl text-[14.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-2 ${
                      isActive
                        ? 'text-[#0f5ecc] bg-[#eef5ff]'
                        : 'text-[#0b111e] hover:text-[#0f5ecc] hover:bg-[#f4f8ff]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="mt-2 pt-2.5 border-t border-[#e4e9f5] grid gap-2">
                <a
                  href={WHATSAPP_PAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl jc-cobalt-bg text-white text-[14px] font-bold shadow-[0_6px_16px_rgba(15,94,204,0.25)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-2"
                >
                  <span>Rejoindre l&apos;accompagnement</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={WHATSAPP_INFO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="py-2 px-3 rounded-xl text-center text-[13.5px] font-semibold text-[#0f5ecc] hover:bg-[#f4f8ff] transition-colors focus-visible:outline-2 focus-visible:outline-[#0099ff] focus-visible:outline-offset-2"
                >
                  Poser une question sur WhatsApp
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
