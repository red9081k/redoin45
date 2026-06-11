import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export default function BackgroundElements() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    // Generate static list of sparkles to prevent client re-render mismatches
    const items: Sparkle[] = [];
    for (let i = 0; i < 20; i++) {
      items.push({
        id: i,
        x: Math.random() * 100, // percentage x
        y: Math.random() * 100, // percentage y
        size: Math.random() * 4 + 2, // 2px to 6px
        duration: Math.random() * 10 + 10, // 10s to 20s
        delay: Math.random() * 5
      });
    }
    setSparkles(items);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Rose-Gold gradient light overlays */}
      <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-amber-500/5 blur-3xl" />
      <div className="absolute bottom-[30%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-rose-500/5 blur-3xl" />
      <div className="absolute top-[60%] left-[30%] w-[35vw] h-[35vw] rounded-full bg-yellow-500/3 blur-3xl" />

      {/* Floating golden dust sparkles */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          id={`sparkle-${sparkle.id}`}
          className="absolute rounded-full bg-gradient-to-tr from-amber-300 via-yellow-200 to-amber-100 opacity-60"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            filter: 'blur(0.5px)',
          }}
          animate={{
            y: [0, -120, 0],
            x: [0, Math.sin(sparkle.id) * 30, 0],
            opacity: [0.1, 0.8, 0.1],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: sparkle.duration,
            repeat: Infinity,
            delay: sparkle.delay,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Floating abstract organic petals */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`petal-${i}`}
          id={`petal-${i}`}
          className="absolute text-rose-300/10 text-xl pointer-events-none"
          style={{
            left: `${15 + i * 15}%`,
            top: `${10 + Math.sin(i) * 30}%`,
          }}
          animate={{
            y: [0, 250],
            x: [0, Math.cos(i) * 50],
            rotate: [0, 360],
          }}
          transition={{
            duration: 25 + i * 5,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          🌸
        </motion.div>
      ))}
    </div>
  );
}
