import { motion } from "motion/react";

export default function FloatingOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Large orb top-left */}
      <motion.div
        className="absolute w-96 h-96 bg-gradient-to-br from-rose-200 to-transparent rounded-full filter blur-3xl opacity-20"
        initial={{ x: -100, y: -100 }}
        animate={{
          x: [0, 20, -20, 0],
          y: [0, -20, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Medium orb bottom-right */}
      <motion.div
        className="absolute w-80 h-80 bg-gradient-to-br from-orange-200 to-transparent rounded-full filter blur-3xl opacity-15 bottom-20 right-10"
        initial={{ x: 100, y: 100 }}
        animate={{
          x: [-20, 20, -20, 0],
          y: [20, -20, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Small orb center-right */}
      <motion.div
        className="absolute w-64 h-64 bg-gradient-to-br from-pink-200 to-transparent rounded-full filter blur-3xl opacity-10 top-1/2 right-1/4"
        initial={{ x: 0, y: 0 }}
        animate={{
          x: [10, -10, 10],
          y: [-10, 10, -10],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
