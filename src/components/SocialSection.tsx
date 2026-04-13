import { useLang } from '@/contexts/LanguageContext';
import t from '@/lib/translations';
import { motion } from 'framer-motion';

const socials = [
  { name: 'Telegram', url: 'https://t.me/falcon_gaming_uz', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z' },
  { name: 'Instagram', url: 'https://www.instagram.com/falcon_gaming.uz/', icon: 'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2zm-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z' },
  { name: 'YouTube', url: 'https://youtube.com/@falcongaming', icon: 'M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 00.5 6.19 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.81 3.02 3.02 0 002.12 2.14c1.87.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 002.12-2.14A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z' },
  { name: 'TikTok', url: 'https://tiktok.com/@falcongaming', icon: 'M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.28 0 .56.04.81.13v-3.5a6.37 6.37 0 00-.81-.05A6.34 6.34 0 003.15 15.4a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.13a8.16 8.16 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.56z' },
];

const SocialSection = () => {
  const { lang } = useLang();

  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-silver font-heading text-3xl md:text-5xl uppercase tracking-wide mb-6">
          {t.social.heading[lang]}
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-12 font-light leading-relaxed">
          {t.social.subtitle[lang]}
        </p>

        <div className="flex justify-center gap-6 md:gap-10">
          {socials.map((s, i) => (
            <motion.a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col items-center gap-2"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-lg bg-muted border border-border flex items-center justify-center group-hover:glow-red group-hover:border-primary/50 transition-all duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-silver group-hover:text-foreground transition-colors">
                  <path d={s.icon} />
                </svg>
              </div>
              <span className="text-muted-foreground text-xs font-heading uppercase tracking-wider group-hover:text-foreground transition-colors">{s.name}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialSection;
