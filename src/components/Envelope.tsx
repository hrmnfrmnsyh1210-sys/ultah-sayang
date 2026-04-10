import { motion } from "motion/react";
import { Heart, Sparkles } from "lucide-react";
import Confetti from "./Confetti";
import { useState } from "react";

export default function Envelope({ onOpen }: { onOpen: () => void }) {
  const [triggerConfetti, setTriggerConfetti] = useState(false);
  const [hoverEnvelope, setHoverEnvelope] = useState(false);

  const handleOpen = () => {
    setTriggerConfetti(true);
    setTimeout(() => onOpen(), 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-rose-100 via-warm-bg to-orange-50 overflow-hidden"
    >
      <Confetti trigger={triggerConfetti} />

      {/* Decorative background elements */}
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 left-20 text-6xl opacity-40"
      >
        ✨
      </motion.div>
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, -5, 0],
        }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-20 right-20 text-6xl opacity-40"
      >
        🌹
      </motion.div>

      <div className="flex flex-col items-center gap-8">
        {/* Main envelope with enhanced design */}
        <motion.div
          initial={{ y: 20, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative"
          onHoverStart={() => setHoverEnvelope(true)}
          onHoverEnd={() => setHoverEnvelope(false)}
        >
          {/* Shadow effect */}
          <motion.div
            animate={{
              boxShadow: hoverEnvelope
                ? "0 30px 60px rgba(244, 63, 94, 0.4)"
                : "0 20px 40px rgba(244, 63, 94, 0.2)",
            }}
            className="absolute -inset-2 bg-gradient-to-br from-rose-200/30 to-orange-200/30 rounded-3xl blur-2xl"
          />

          {/* Main envelope body with pattern */}
          <div className="relative w-96 h-64 bg-gradient-to-br from-white via-rose-50 to-white rounded-2xl shadow-2xl border-4 border-rose-200 overflow-visible">
            {/* Envelope pattern/texture */}
            <div className="absolute inset-0 opacity-5">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <defs>
                  <pattern
                    id="pattern"
                    x="0"
                    y="0"
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M0,10 h20 M10,0 v20"
                      stroke="rose"
                      strokeWidth="0.5"
                    />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#pattern)" />
              </svg>
            </div>

            {/* Floral corner decorations */}
            <div className="absolute -top-6 -left-6 text-4xl">🌸</div>
            <div className="absolute -top-6 -right-6 text-4xl">🌸</div>
            <div className="absolute -bottom-6 -left-6 text-4xl">🌹</div>
            <div className="absolute -bottom-6 -right-6 text-4xl">🌹</div>

            {/* Envelope flap with animation */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={{ rotateX: hoverEnvelope ? -30 : -20 }}
              transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
              style={{ transformOrigin: "top" }}
              className="absolute top-0 left-0 right-0 w-full h-32 bg-gradient-to-b from-rose-300 via-rose-200 to-rose-100 rounded-t-2xl border-b-4 border-rose-300 flex flex-col items-center justify-center shadow-lg"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-5xl mb-2"
              >
                💌
              </motion.div>
            </motion.div>

            {/* Envelope content/message */}
            <div className="absolute top-1/3 left-8 right-8 text-center">
              <motion.p
                className="font-serif text-rose-800 text-2xl italic font-bold mb-2"
                animate={{ scale: hoverEnvelope ? 1.05 : 1 }}
                transition={{ duration: 0.3 }}
              >
                Untuk sayangku cintaku... 💕
              </motion.p>
              <p className="text-rose-600 text-sm font-serif italic">
                ✨ Buka dengan hati-hati ✨
              </p>
            </div>

            {/* Wax seal with animation */}
            <motion.div
              animate={{
                rotate: 360,
                scale: hoverEnvelope ? 1.15 : 1,
              }}
              transition={{
                rotate: { delay: 1.2, duration: 3, repeat: Infinity },
                scale: { duration: 0.3 },
              }}
              className="absolute -bottom-6 right-8 w-16 h-16 bg-gradient-to-br from-rose-500 to-rose-700 rounded-full flex items-center justify-center shadow-2xl border-4 border-white"
            >
              <Heart className="text-white" size={28} fill="white" />
            </motion.div>

            {/* Decorative stickers/stamps */}
            <motion.div
              animate={{ rotate: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-12 right-6 text-3xl"
            >
              📮
            </motion.div>

            {/* Ribbon effect */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute left-1/2 top-1/2 transform -translate-x-1/2 w-1 h-32 bg-gradient-to-b from-rose-300 to-rose-200 opacity-30 rounded-full"
            />
          </div>

          {/* Floating sparkles around envelope */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`sparkle-${i}`}
              animate={{
                y: [-30, 30, -30],
                x: [0, Math.cos(i) * 50, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                delay: 0.2 + i * 0.2,
                duration: 2 + i * 0.2,
                repeat: Infinity,
              }}
              className="absolute"
              style={{
                left: `${50 + Math.cos(i) * 60}%`,
                top: `${50 + Math.sin(i) * 60}%`,
              }}
            >
              <Sparkles className="text-rose-300" size={16} />
            </motion.div>
          ))}

          {/* Floating hearts */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`heart-${i}`}
              animate={{
                y: [-30, 30, -30],
                x: [0, Math.sin(i) * 50, 0],
                rotate: [0, 20, 0],
              }}
              transition={{
                delay: 0.3 + i * 0.2,
                duration: 3,
                repeat: Infinity,
              }}
              className={`absolute`}
              style={{
                left: `${50 + Math.sin(i) * 80}%`,
                top: `${-40 + i * 40}%`,
              }}
            >
              <Heart className="text-rose-400" size={24} fill="currentColor" />
            </motion.div>
          ))}
        </motion.div>

        {/* Fun instruction text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center"
        >
          <motion.p
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-rose-600 text-sm font-serif italic mb-4"
          >
            ⬇️ Scroll atau hover di amplop ⬇️
          </motion.p>
        </motion.div>

        {/* Open button with enhanced styling */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          onClick={handleOpen}
          whileHover={{
            scale: 1.1,
            boxShadow: "0 20px 40px rgba(244, 63, 94, 0.5)",
            rotate: 2,
          }}
          whileTap={{ scale: 0.95 }}
          className="relative px-12 py-4 bg-gradient-to-r from-rose-400 via-rose-500 to-rose-600 text-white font-serif text-xl rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 font-bold overflow-hidden group"
        >
          <motion.div
            className="absolute inset-0 bg-white/20"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.5 }}
          />
          <span className="relative flex items-center gap-2">
            <motion.span
              animate={{ scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              💕
            </motion.span>
            Buka Amplop
            <motion.span
              animate={{ scale: [1, 1.2, 1], rotate: [0, -15, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              💕
            </motion.span>
          </span>
        </motion.button>

        {/* Cute sub-text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="text-rose-600 text-sm font-serif italic mt-2 text-center"
        >
          <motion.span
            animate={{
              scale: [1, 1.1, 1],
              color: ["#be123c", "#ec4899", "#be123c"],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✨ Tonton kejutan spesialmu... ✨
          </motion.span>
        </motion.p>
      </div>
    </motion.div>
  );
}
