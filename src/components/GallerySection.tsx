import { useState } from 'react';
import { useLang } from '@/contexts/LanguageContext';
import t from '@/lib/translations';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const galleryColors = [
  'from-primary/30 to-secondary/40',
  'from-secondary/40 to-primary/20',
  'from-accent/20 to-primary/30',
  'from-primary/20 to-muted/40',
  'from-secondary/30 to-accent/20',
  'from-primary/40 to-secondary/20',
  'from-accent/30 to-primary/20',
  'from-primary/30 to-accent/30',
  'from-secondary/20 to-primary/40',
  'from-primary/20 to-secondary/30',
  'from-accent/20 to-secondary/40',
  'from-secondary/40 to-accent/20',
];

const GallerySection = () => {
  const { lang } = useLang();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const captions = t.gallery.captions[lang];

  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <h2 className="text-silver font-heading text-3xl md:text-5xl font-bold uppercase tracking-wider text-center mb-16">
          {t.gallery.heading[lang]}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 12 }, (_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setLightbox(i)}
              className={`relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer group bg-gradient-to-br ${galleryColors[i]} border border-border`}
            >
              {/* Geometric triangle decoration */}
              <div className="absolute inset-0 triangle-pattern opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-heading text-4xl font-bold text-foreground/20 uppercase">{captions[i]}</span>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="font-heading text-lg font-bold text-foreground uppercase tracking-wider">{captions[i]}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] bg-background/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 text-silver hover:text-foreground">
              <X size={32} />
            </button>
            <div className={`w-full max-w-3xl aspect-[4/3] rounded-lg bg-gradient-to-br ${galleryColors[lightbox]} border border-border flex items-center justify-center`}>
              <div className="triangle-pattern absolute inset-0 opacity-20 rounded-lg" />
              <span className="font-heading text-4xl font-bold text-foreground uppercase tracking-wider">{captions[lightbox]}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
