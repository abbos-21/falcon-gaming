import { useLang } from '@/contexts/LanguageContext';
import t from '@/lib/translations';
import { Phone } from 'lucide-react';

const PHONE = '+998901234567';

const BookingSection = () => {
  const { lang } = useLang();

  return (
    <section id="booking" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <h2 className="text-silver font-heading text-3xl md:text-5xl uppercase tracking-wide text-center mb-4">
          {t.booking.heading[lang]}
        </h2>
        <p className="text-muted-foreground text-center mb-8 max-w-xl mx-auto font-light leading-relaxed">
          {t.booking.subtitle[lang]}
        </p>

        <div className="text-center">
          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-10 py-4 rounded font-heading text-sm uppercase tracking-widest glow-gold hover:scale-105 transition-transform"
          >
            <Phone size={20} />
            {t.booking.callBtn[lang]}
          </a>
          <p className="text-muted-foreground text-sm mt-4">{t.booking.hours[lang]}</p>

          <div className="flex justify-center gap-4 mt-4">
            <a href="https://t.me/falcon_gaming_uz" target="_blank" rel="noopener noreferrer" className="text-silver hover:text-foreground transition-colors">
              Telegram
            </a>
            <a href="https://wa.me/998901234567" target="_blank" rel="noopener noreferrer" className="text-silver hover:text-foreground transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
