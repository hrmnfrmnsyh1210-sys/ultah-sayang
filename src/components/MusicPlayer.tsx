import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Music, Pause, Play } from "lucide-react";
import musicFile from "../assets/audio/hbd.mp3";

export default function MusicPlayer({
  shouldAutoPlay = false,
}: {
  shouldAutoPlay?: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    // Attempt to autoplay (might be blocked by browser)
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  useEffect(() => {
    // Autoplay musik saat amplop dibuka
    if (shouldAutoPlay && audioRef.current && !isPlaying) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Browser might block autoplay, no big deal
        });
    }
  }, [shouldAutoPlay]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio ref={audioRef} src={musicFile} loop />

      {/* Pulsing hearts background effect */}
      {isPlaying && (
        <>
          <motion.div
            className="absolute inset-0 rounded-full bg-rose-200/30"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`pulse-${i}`}
              className="absolute inset-0 rounded-full border-2 border-rose-300"
              animate={{
                scale: [1, 1.3 * (i + 1), 1.5 * (i + 1)],
                opacity: [1, 0],
              }}
              transition={{
                duration: 1.5,
                delay: i * 0.3,
                repeat: Infinity,
              }}
            />
          ))}
        </>
      )}

      <motion.button
        onClick={togglePlay}
        className="relative w-14 h-14 bg-white/80 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-rose-800 border border-rose-100 hover:bg-rose-50 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        {isPlaying ? (
          <Pause size={24} />
        ) : (
          <div className="relative">
            <Play size={24} className="ml-1" />
            <motion.div
              className="absolute -top-1 -right-1"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Music size={12} className="text-rose-400" />
            </motion.div>
          </div>
        )}
      </motion.button>
    </div>
  );
}
