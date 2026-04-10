import { motion } from "motion/react";

export default function LoveParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-rose-300"
          initial={{
            x: Math.random() * 100 - 50 + "%",
            y: Math.random() * 100 - 50 + "%",
            opacity: 0,
            scale: 0,
          }}
          whileInView={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            y: [
              Math.random() * 100 - 50 + "%",
              Math.random() * 100 - 50 + "%",
              Math.random() * 100 - 50 + "%",
            ],
          }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{
            duration: Math.random() * 3 + 2,
            delay: i * 0.05,
          }}
        >
          <span className="text-2xl">
            {["💗", "💕", "❤️", "✨"][Math.floor(Math.random() * 4)]}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
