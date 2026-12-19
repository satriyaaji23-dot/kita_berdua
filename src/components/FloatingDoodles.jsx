import { motion } from 'framer-motion';

const DOODLES = [
  { id: 1, icon: '💕', top: '8%', left: '5%', size: 'text-2xl', duration: 6, delay: 0 },
  { id: 2, icon: '✨', top: '16%', right: '7%', size: 'text-xl', duration: 5, delay: 0.8 },
  { id: 3, icon: '☁️', top: '34%', left: '3%', size: 'text-3xl', duration: 8, delay: 0.4 },
  { id: 4, icon: '🌸', top: '48%', right: '4%', size: 'text-2xl', duration: 6.5, delay: 1.2 },
  { id: 5, icon: '⭐', top: '65%', left: '6%', size: 'text-xl', duration: 5.5, delay: 0.6 },
  { id: 6, icon: '💌', top: '78%', right: '6%', size: 'text-2xl', duration: 7, delay: 1.5 },
  { id: 7, icon: '🧸', top: '90%', left: '4%', size: 'text-2xl', duration: 7.5, delay: 0.3 },
];

export default function FloatingDoodles() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none" aria-hidden="true">
      {DOODLES.map((item) => (
        <motion.div
          key={item.id}
          className={`absolute opacity-45 ${item.size}`}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
          }}
          animate={{
            y: [0, -14, 0, 10, 0],
            rotate: [-6, 6, -4, 5, -6],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: item.delay,
          }}
        >
          {item.icon}
        </motion.div>
      ))}
    </div>
  );
}
