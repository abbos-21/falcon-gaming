import { useState, useEffect } from 'react';
import { useLang } from '@/contexts/LanguageContext';
import t from '@/lib/translations';
import { Phone, Menu, X } from 'lucide-react';
import falconLogo from '@/assets/falcon-logo.jpg';

const PHONE_NUMBER = '+998901234567';

const Navbar = () => {
  const { lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: t.nav.home[lang], href: '#home' },
    { label: t.nav.zones[lang], href: '#zones' },
    { label: t.nav.hardware[lang], href: '#hardware' },
    { label: t.nav.gallery[lang], href: '#gallery' },
    { label: t.nav.contacts[lang], href: '#contacts' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between h-16 md:h-20">
        <a href="#home" className="flex items-center gap-2">
          <img src={falconLogo} alt="Falcon Gaming" className="h-10 md:h-12 w-auto rounded" />
          <span className="font-heading text-2xl md:text-3xl font-bold tracking-wider text-foreground">
            FALCON<span className="text-primary"> GAMING</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-6">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-silver text-sm font-medium uppercase tracking-widest hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* Lang toggle */}
          <div className="flex items-center gap-1 text-sm font-heading font-semibold">
            <button onClick={() => setLang('ru')} className={`px-2 py-1 rounded transition-colors ${lang === 'ru' ? 'text-accent' : 'text-silver hover:text-foreground'}`}>
              RU
            </button>
            <span className="text-muted-foreground">|</span>
            <button onClick={() => setLang('uz')} className={`px-2 py-1 rounded transition-colors ${lang === 'uz' ? 'text-accent' : 'text-silver hover:text-foreground'}`}>
              UZ
            </button>
          </div>

          {/* Book CTA */}
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="hidden md:flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded font-heading font-bold text-sm uppercase tracking-wider glow-gold hover:scale-105 transition-transform"
          >
            <Phone size={16} />
            {t.nav.book[lang]}
          </a>

          {/* Mobile menu */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-silver">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-background/98 backdrop-blur-md border-t border-border">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="text-silver text-lg font-heading uppercase tracking-widest hover:text-foreground transition-colors">
                {l.label}
              </a>
            ))}
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="flex items-center justify-center gap-2 bg-accent text-accent-foreground px-5 py-3 rounded font-heading font-bold text-sm uppercase tracking-wider glow-gold mt-2"
            >
              <Phone size={16} />
              {t.nav.book[lang]}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
