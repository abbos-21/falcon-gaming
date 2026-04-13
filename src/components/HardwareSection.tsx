import { useLang } from '@/contexts/LanguageContext';
import t from '@/lib/translations';
import { Cpu, Monitor, Mouse, Keyboard } from 'lucide-react';
import { motion } from 'framer-motion';

const specs = [
  {
    zone: 'Regular', fps: '~180', fpsColor: 'bg-silver', fpsWidth: '35%', border: 'border-glow-silver',
    cpu: 'Intel Core i5-12400F', gpu: 'NVIDIA RTX 3060', monitor: '24" 75Hz IPS',
    mouse: 'Logitech G102', keyboard: 'Redragon K552',
  },
  {
    zone: 'Bootcamp', fps: '~280', fpsColor: 'bg-primary', fpsWidth: '55%', border: 'border-glow-red',
    cpu: 'Intel Core i5-13400F', gpu: 'NVIDIA RTX 4060', monitor: '24" 144Hz IPS',
    mouse: 'Logitech G304', keyboard: 'HyperX Alloy Core',
  },
  {
    zone: 'VIP 2', fps: '~400', fpsColor: 'bg-primary', fpsWidth: '78%', border: 'border-glow-red-bright',
    cpu: 'Intel Core i7-13700K', gpu: 'NVIDIA RTX 4070 Ti', monitor: '27" 240Hz IPS',
    mouse: 'Logitech G Pro X Superlight', keyboard: 'HyperX Alloy Origins',
  },
  {
    zone: 'VIP 1', fps: '~500+', fpsColor: 'bg-accent', fpsWidth: '95%', border: 'border-glow-gold',
    cpu: 'Intel Core i9-14900K', gpu: 'NVIDIA RTX 4080 Super', monitor: '27" 360Hz IPS',
    mouse: 'Razer DeathAdder V3 Pro', keyboard: 'Razer Huntsman V3 Pro',
  },
];

const HardwareSection = () => {
  const { lang } = useLang();

  return (
    <section id="hardware" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <h2 className="text-silver font-heading text-3xl md:text-5xl font-bold uppercase tracking-wider text-center mb-16">
          {t.hardware.heading[lang]}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specs.map((s, i) => (
            <motion.div
              key={s.zone}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`bg-glass rounded-lg p-6 ${s.border} hover:scale-[1.02] transition-transform`}
            >
              <h3 className="font-heading text-xl font-bold text-foreground uppercase tracking-wider mb-4">{s.zone}</h3>

              <div className="space-y-3 text-sm">
                <Row icon={<Cpu size={14} />} label={s.cpu} />
                <Row icon={<Monitor size={14} />} label={s.gpu} />
                <Row icon={<Monitor size={14} />} label={s.monitor} />
                <Row icon={<Mouse size={14} />} label={s.mouse} />
                <Row icon={<Keyboard size={14} />} label={s.keyboard} />
              </div>

              {/* FPS HUD badge */}
              <div className="mt-6 bg-muted rounded p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground text-xs uppercase tracking-wider">{t.hardware.avgFps[lang]}</span>
                  <span className="font-heading font-bold text-lg text-foreground">{s.fps}</span>
                </div>
                <div className="w-full bg-background rounded-full h-2">
                  <div className={`h-2 rounded-full ${s.fpsColor} transition-all`} style={{ width: s.fpsWidth }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Row = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <div className="flex items-center gap-2 text-silver">
    <span className="text-muted-foreground">{icon}</span>
    <span>{label}</span>
  </div>
);

export default HardwareSection;
