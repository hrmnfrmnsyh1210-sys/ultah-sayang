import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface TypewriterProps {
  text: string;
  delay?: number;
  speed?: number;
  shouldStart?: boolean;
}

export default function Typewriter({
  text,
  delay = 0,
  speed = 30,
  shouldStart = true,
}: TypewriterProps) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    if (!shouldStart) {
      setDisplayedText("");
      return;
    }

    let timeout: NodeJS.Timeout;
    let index = 0;

    const type = () => {
      if (index < text.length) {
        setDisplayedText(text.substring(0, index + 1));
        index++;
        timeout = setTimeout(type, speed);
      }
    };

    const delayTimeout = setTimeout(type, delay);

    return () => {
      clearTimeout(timeout);
      clearTimeout(delayTimeout);
    };
  }, [text, delay, speed, shouldStart]);

  return (
    <>
      {displayedText}
      {displayedText.length < text.length && shouldStart && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          className="ml-1"
        >
          |
        </motion.span>
      )}
    </>
  );
}
