import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface Confetto {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  rotate: number;
}

export default function Confetti({ trigger }: { trigger: boolean }) {
  const [confetti, setConfetti] = useState<Confetto[]>([]);

  useEffect(() => {
    if (!trigger) return;

    const newConfetti: Confetto[] = [...Array(50)].map((_, i) => ({
      id: i,
      x: Math.random() * 100 - 50,
      y: 0,
      delay: Math.random() * 0.3,
      duration: Math.random() * 2 + 2.5,
      rotate: Math.random() * 720,
    }));

    setConfetti(newConfetti);

    const timeout = setTimeout(() => setConfetti([]), 4000);
    return () => clearTimeout(timeout);
  }, [trigger]);

  return (
    <>
      {confetti.map((c) => (
        <motion.div
          key={c.id}
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{
            x: c.x * 50,
            y: window.innerHeight,
            opacity: 0,
            rotate: c.rotate,
          }}
          transition={{
            duration: c.duration,
            delay: c.delay,
            ease: "easeIn",
          }}
          className="fixed pointer-events-none"
          style={{
            left: "50%",
            top: 0,
          }}
        >
          <div className="text-2xl">
            {["💕", "❤️", "💗", "✨", "🌹"][Math.floor(Math.random() * 5)]}
          </div>
        </motion.div>
      ))}
    </>
  );
}
