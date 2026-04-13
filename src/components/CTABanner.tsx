import { useLang } from "@/contexts/LanguageContext";
import t from "@/lib/translations";
import { Phone, Car } from "lucide-react";
import { motion } from "framer-motion";

const PHONE = "+998901234567";
const LAT = 41.31898;
const LON = 69.340424;
const YANDEX_GO = `yandextaxi://route?end-lat=${LAT}&end-lon=${LON}`;

const CTABanner = () => {
  const { lang } = useLang();

  return (
    <section className="py-20 md:py-28 gradient-cta relative overflow-hidden">
      <div className="absolute inset-0 triangle-pattern opacity-10" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto px-4 text-center relative z-10"
      >
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground uppercase tracking-wider mb-4">
          {t.cta.heading[lang]}
        </h2>
        <p className="text-foreground/80 text-lg mb-10 max-w-xl mx-auto">
          {t.cta.subtitle[lang]}
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center justify-center gap-3 bg-accent text-accent-foreground px-8 py-4 rounded font-heading font-bold text-base uppercase tracking-wider glow-gold hover:scale-105 transition-transform"
          >
            <Phone size={20} />
            {t.cta.callBtn[lang]}
          </a>
          <a
            href={YANDEX_GO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded font-heading font-bold text-base uppercase tracking-wider glow-red hover:scale-105 transition-transform"
          >
            <Car size={20} />
            {t.cta.taxiBtn[lang]}
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default CTABanner;
