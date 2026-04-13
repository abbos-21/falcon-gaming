import { useLang } from "@/contexts/LanguageContext";
import t from "@/lib/translations";
import { MapPin, Car, Clock } from "lucide-react";
import { motion } from "framer-motion";

const LAT = 41.31898;
const LON = 69.340424;
const YANDEX_GO_LINK = `yandextaxi://route?end-lat=${LAT}&end-lon=${LON}`;

const MapSection = () => {
  const { lang } = useLang();

  return (
    <section id="contacts" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <h2 className="text-silver font-heading text-3xl md:text-5xl font-bold uppercase tracking-wider text-center mb-16">
          {t.map.heading[lang]}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map embed */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-lg overflow-hidden border border-border h-80 lg:h-full min-h-[320px]"
          >
            <iframe
              src={`https://www.google.com/maps?q=${LAT},${LON}&z=15&output=embed`}
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter:
                  "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Falcon Gaming Location"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center gap-6"
          >
            <div className="flex items-start gap-3">
              <MapPin size={20} className="text-primary mt-1 shrink-0" />
              <p className="text-silver">{t.map.address[lang]}</p>
            </div>

            <div className="flex items-start gap-3">
              <Clock size={20} className="text-primary mt-1 shrink-0" />
              <p className="text-silver">{t.map.openHours[lang]}</p>
            </div>

            <a
              href={YANDEX_GO_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded font-heading font-bold text-base uppercase tracking-wider glow-red hover:scale-105 transition-transform w-fit"
            >
              <Car size={20} />
              {t.map.taxiBtn[lang]}
            </a>
            <p className="text-muted-foreground text-xs">
              {t.map.taxiNote[lang]}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
