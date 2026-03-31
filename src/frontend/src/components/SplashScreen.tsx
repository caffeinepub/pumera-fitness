import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!started) return;

    const audio = new Audio(
      "/assets/acer_logo_company-019d436a-c7e9-73d7-ae46-beffa1d4c7ac.mp3",
    );
    audioRef.current = audio;
    audio.volume = 0.8;
    audio.play().catch(() => {});

    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 600);
    }, 3500);

    return () => {
      clearTimeout(timer);
      audio.pause();
    };
  }, [started, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: "#000" }}
          data-ocid="splash.modal"
        >
          {!started ? (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              onClick={() => setStarted(true)}
              className="flex flex-col items-center gap-8 focus:outline-none"
            >
              <motion.img
                src="/assets/generated/puma-logo-transparent.dim_400x400.png"
                alt="Puma Logo"
                className="w-40 h-40 object-contain"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              />
              <motion.p
                className="font-display uppercase tracking-[0.4em] text-sm"
                style={{ color: "oklch(0.55 0.22 10)" }}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              >
                TAP TO START
              </motion.p>
            </motion.button>
          ) : (
            <>
              <motion.img
                src="/assets/generated/puma-logo-transparent.dim_400x400.png"
                alt="Puma Logo"
                className="w-40 h-40 object-contain animate-pulse-glow"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              />
              <motion.div
                className="w-64 h-0.5 my-6"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, oklch(0.55 0.22 10), transparent)",
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="text-center"
              >
                <p
                  className="font-display font-black uppercase tracking-[0.4em] text-6xl text-glow-cyan"
                  style={{ color: "oklch(0.55 0.22 10)" }}
                >
                  PUMA GO
                </p>
                <p
                  className="font-display uppercase tracking-[0.3em] text-sm mt-2"
                  style={{ color: "oklch(0.68 0.025 230)" }}
                >
                  RUN YOUR FUTURE
                </p>
              </motion.div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
