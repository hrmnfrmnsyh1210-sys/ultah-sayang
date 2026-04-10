import { motion } from "motion/react";
import { Heart } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2070&auto=format&fit=crop"
          alt="Romantic background"
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-warm-bg/40 via-warm-bg/60 to-warm-bg"></div>
      </div>

      {/* Floating Hearts Animation */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-300/40"
            initial={{
              y: "110vh",
              x: Math.random() * 100 + "vw",
              scale: Math.random() * 0.5 + 0.5,
              rotate: Math.random() * 360,
            }}
            animate={{
              y: "-10vh",
              rotate: Math.random() * 360 + 180,
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10,
            }}
          >
            <Heart fill="currentColor" size={24} />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-3xl glass-panel p-12 rounded-3xl mx-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <p className="text-rose-800 font-sans tracking-[0.2em] uppercase text-sm mb-4 font-medium">
            Spesial Buat Si Cantik
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-warm-text mb-6 leading-tight animate-glow">
            Happy Level Up <br />
            <span className="italic text-rose-900">Sayang!</span>
          </h1>
          <p className="text-lg md:text-xl text-warm-text/80 font-sans max-w-xl mx-auto leading-relaxed">
            Sengaja bikin ini biar kamu senyum-senyum sendiri. Awas aja kalau
            nggak baper, udah begadang nih bikinnya! 😜❤️
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-12"
        >
          <p className="text-sm text-warm-text/60 tracking-widest uppercase mb-2">
            Scroll pelan-pelan ya
          </p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-px h-16 bg-rose-300 mx-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}
