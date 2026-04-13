import { useLang } from '@/contexts/LanguageContext';
import t from '@/lib/translations';
import { motion } from 'framer-motion';
import heroBg from '@/assets/hero-bg.jpg';

const HeroSection = () => {
  const { lang } = useLang();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* BG image */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Falcon Gaming Arena" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 triangle-pattern opacity-30" />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase tracking-wider text-foreground leading-tight"
        >
          {t.hero.tagline[lang]}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 text-silver text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
        >
          {t.hero.subtitle[lang]}
        </motion.p>

        <motion.a
          href="#zones"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="inline-flex items-center mt-10 bg-accent text-accent-foreground px-8 py-4 rounded font-heading font-bold text-lg uppercase tracking-wider glow-gold hover:scale-105 transition-transform"
        >
          {t.hero.cta[lang]}
        </motion.a>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
