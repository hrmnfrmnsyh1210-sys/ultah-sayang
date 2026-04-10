import { useState } from "react";
import { AnimatePresence } from "motion/react";
import Envelope from "./components/Envelope";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Letter from "./components/Letter";
import MusicPlayer from "./components/MusicPlayer";
import ParticleTrail from "./components/ParticleTrail";
import FloatingOrbs from "./components/FloatingOrbs";

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  return (
    <main className="min-h-screen w-full bg-warm-bg text-warm-text font-sans selection:bg-rose-200 selection:text-rose-900">
      <FloatingOrbs />
      <ParticleTrail />

      <AnimatePresence>
        {!isEnvelopeOpen && <Envelope onOpen={() => setIsEnvelopeOpen(true)} />}
      </AnimatePresence>

      <MusicPlayer shouldAutoPlay={isEnvelopeOpen} />
      <Hero />
      <Gallery />
      <Letter />

      <footer className="py-8 text-center text-warm-text/50 text-sm">
        <p>Dibuat dengan 99% cinta dan 1% Kangen kamu. ❤️</p>
      </footer>
    </main>
  );
}
