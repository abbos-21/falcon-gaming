import { useLang } from '@/contexts/LanguageContext';
import t from '@/lib/translations';
import { Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const PHONE = '+998901234567';

const currency = { ru: 'сўм', uz: 'soʻm' };

const zones = [
  { name: 'Regular', pcs: 10, hourly: '25 000', h3: '70 000', h5: '115 000', border: 'border-glow-silver', btnClass: 'bg-silver text-silver-foreground', glow: '' },
  { name: 'Bootcamp', pcs: 5, hourly: '38 000', h3: '100 000', h5: '175 000', border: 'border-glow-red', btnClass: 'bg-primary text-primary-foreground', glow: '' },
  { name: 'VIP 2', pcs: 5, hourly: '50 000', h3: '140 000', h5: '240 000', border: 'border-glow-red-bright', btnClass: 'bg-primary text-primary-foreground', glow: 'glow-red' },
  { name: 'VIP 1', pcs: 5, hourly: '63 000', h3: '175 000', h5: '300 000', border: 'border-glow-gold', btnClass: 'bg-accent text-accent-foreground', glow: 'glow-gold', best: true },
];

const ZonesSection = () => {
  const { lang } = useLang();

  return (
    <section id="zones" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <h2 className="text-silver font-heading text-3xl md:text-5xl font-bold uppercase tracking-wider text-center mb-16">
          {t.zones.heading[lang]}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {zones.map((z, i) => (
            <motion.div
              key={z.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-glass rounded-lg p-6 ${z.border} ${z.glow} hover:scale-[1.02] transition-transform`}
            >
              {z.best && (
                <div className="absolute -top-3 right-4 bg-accent text-accent-foreground px-3 py-1 rounded text-xs font-heading font-bold uppercase tracking-wider">
                  {t.zones.bestBadge[lang]}
                </div>
              )}

              <h3 className="font-heading text-2xl font-bold text-foreground uppercase tracking-wider">{z.name}</h3>
              <p className="text-muted-foreground text-sm mt-1">{z.pcs} {t.zones.computers[lang]}</p>

              <div className="mt-6 space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-silver text-sm">{t.zones.hourly[lang]}</span>
                  <span className="font-heading text-2xl font-bold text-foreground">{z.hourly} {currency[lang]}</span>
                </div>
                <div className="border-t border-border" />
                <div className="flex justify-between items-baseline">
                  <span className="text-silver text-sm">{t.zones.hours3[lang]}</span>
                  <span className="font-heading text-xl font-bold text-foreground">{z.h3} {currency[lang]}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-silver text-sm">{t.zones.hours5[lang]}</span>
                  <span className="font-heading text-xl font-bold text-foreground">{z.h5} {currency[lang]}</span>
                </div>
              </div>

              <p className="text-muted-foreground text-xs mt-4">{t.zones.weekdayOnly[lang]}</p>

              <a
                href={`tel:${PHONE}`}
                className={`mt-6 flex items-center justify-center gap-2 w-full py-3 rounded font-heading font-bold text-sm uppercase tracking-wider hover:scale-105 transition-transform ${z.btnClass}`}
              >
                <Phone size={14} />
                {t.zones.bookBtn[lang]}
              </a>
            </motion.div>
          ))}
        </div>

        <p className="text-muted-foreground text-sm text-center mt-10 max-w-2xl mx-auto">
          {t.zones.footnote[lang]}
        </p>
      </div>
    </section>
  );
};

export default ZonesSection;
