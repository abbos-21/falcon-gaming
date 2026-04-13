import { useState } from 'react';
import { useLang } from '@/contexts/LanguageContext';
import t from '@/lib/translations';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const galleryImages = [
  '/images/1.webp',
  '/images/2.webp',
  '/images/3.webp',
  '/images/4.webp',
  '/images/5.webp',
  '/images/6.webp',
];

const GallerySection = () => {
  const { lang } = useLang();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const captions = t.gallery.captions[lang];

  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <h2 className="text-silver font-heading text-3xl md:text-5xl uppercase tracking-wide text-center mb-16">
          {t.gallery.heading[lang]}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setLightbox(i)}
              className="relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer group border border-border"
            >
              <img
                src={src}
                alt={captions[i]}
                className="w-full h-full object-cover"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="font-heading text-base text-foreground uppercase tracking-widest">{captions[i]}</span>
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
            <div className="w-full max-w-3xl aspect-[4/3] rounded-lg overflow-hidden border border-border">
              <img
                src={galleryImages[lightbox]}
                alt={captions[lightbox]}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
