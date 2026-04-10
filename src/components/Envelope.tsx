import { motion } from "motion/react";
import { Heart } from "lucide-react";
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-rose-50 via-warm-bg to-orange-50 overflow-hidden"
    >
      <Confetti trigger={triggerConfetti} />

      <div className="flex flex-col items-center gap-8">
        {/* Main elegant envelope */}
        <motion.div
          initial={{ y: 20, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative"
          onHoverStart={() => setHoverEnvelope(true)}
          onHoverEnd={() => setHoverEnvelope(false)}
        >
          {/* Elegant shadow */}
          <motion.div
            animate={{
              boxShadow: hoverEnvelope
                ? "0 25px 50px rgba(244, 63, 94, 0.25)"
                : "0 15px 35px rgba(244, 63, 94, 0.15)",
            }}
            className="absolute -inset-1 bg-gradient-to-br from-rose-100/30 to-transparent rounded-3xl blur-2xl"
          />

          {/* Clean envelope body */}
          <div className="relative w-96 h-64 bg-white rounded-2xl shadow-xl border-2 border-rose-200/60 overflow-visible">
            {/* Envelope flap */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={{ rotateX: hoverEnvelope ? -25 : -15 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              style={{ transformOrigin: "top" }}
              className="absolute top-0 left-0 right-0 w-full h-32 bg-gradient-to-b from-rose-300 to-rose-200 rounded-t-2xl border-b-2 border-rose-200 flex items-center justify-center shadow-md"
            >
              <motion.span
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="text-4xl"
              >
                💌
              </motion.span>
            </motion.div>

            {/* Message inside */}
            <div className="absolute top-1/3 left-8 right-8 text-center">
              <p className="font-serif text-rose-700 text-xl italic font-medium">
                Untuk sayangku...
              </p>
            </div>

            {/* Wax seal */}
            <motion.div
              animate={{
                rotate: 360,
                scale: hoverEnvelope ? 1.1 : 1,
              }}
              transition={{
                rotate: {
                  delay: 1,
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                },
                scale: { duration: 0.3 },
              }}
              className="absolute -bottom-5 right-8 w-14 h-14 bg-gradient-to-br from-rose-500 to-rose-600 rounded-full flex items-center justify-center shadow-lg border-4 border-white"
            >
              <Heart className="text-white" size={24} fill="white" />
            </motion.div>
          </div>
        </motion.div>

        {/* Instruction text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-rose-600 text-sm font-serif italic"
        >
          Klik untuk membuka...
        </motion.p>

        {/* Open button - clean and elegant */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          onClick={handleOpen}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-3 bg-gradient-to-r from-rose-400 to-rose-500 text-white font-serif text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 font-medium"
        >
          Buka Amplop 💕
        </motion.button>

        {/* Cute sub-text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="text-rose-600 text-xs font-serif italic mt-2"
        >
          Scroll down untuk surprise!
        </motion.p>
      </div>
    </motion.div>
  );
}
