import { useLang } from '@/contexts/LanguageContext';
import t from '@/lib/translations';
import falconLogo from '@/assets/falcon-logo.jpg';

const FooterSection = () => {
  const { lang, setLang } = useLang();

  const links = [
    { label: t.nav.home[lang], href: '#home' },
    { label: t.nav.zones[lang], href: '#zones' },
    { label: t.nav.hardware[lang], href: '#hardware' },
    { label: t.nav.gallery[lang], href: '#gallery' },
    { label: t.nav.contacts[lang], href: '#contacts' },
  ];

  return (
    <footer className="bg-muted/30 border-t border-border py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm font-bold text-silver uppercase tracking-wider mb-4">{t.footer.quickLinks[lang]}</h4>
            <ul className="space-y-2">
              {links.map(l => (
                <li key={l.href}><a href={l.href} className="text-muted-foreground text-sm hover:text-foreground transition-colors">{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm font-bold text-silver uppercase tracking-wider mb-4">{t.footer.contactInfo[lang]}</h4>
            <div className="space-y-2 text-muted-foreground text-sm">
              <p>{t.map.address[lang]}</p>
              <p>+998 90 123 45 67</p>
              <div className="flex gap-3 mt-2">
                <a href="https://t.me/falcongaming" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Telegram</a>
                <a href="https://wa.me/998901234567" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">WhatsApp</a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading text-sm font-bold text-silver uppercase tracking-wider mb-4">{t.footer.openingHours[lang]}</h4>
            <p className="text-muted-foreground text-sm">{t.footer.daily[lang]}: 10:00 – 02:00</p>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading text-sm font-bold text-silver uppercase tracking-wider mb-4">{t.footer.socialMedia[lang]}</h4>
            <div className="flex gap-3 text-muted-foreground text-sm">
              {['Telegram', 'Instagram', 'YouTube', 'TikTok'].map(s => (
                <a key={s} href="#" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">{s}</a>
              ))}
            </div>
            {/* Lang toggle */}
            <div className="flex items-center gap-1 mt-4 text-sm font-heading font-semibold">
              <button onClick={() => setLang('ru')} className={lang === 'ru' ? 'text-accent' : 'text-silver hover:text-foreground'}>RU</button>
              <span className="text-muted-foreground">|</span>
              <button onClick={() => setLang('uz')} className={lang === 'uz' ? 'text-accent' : 'text-silver hover:text-foreground'}>UZ</button>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 flex flex-col items-center gap-3">
          <img src={falconLogo} alt="Falcon Gaming" className="h-12 w-auto rounded" />
          <p className="text-muted-foreground text-xs">{t.footer.copyright[lang]}</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
