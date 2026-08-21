import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";

import HeartBeat from "../components/HeartBeat";
import SceneButton from "../components/SceneButton";

function HeartExplosion() {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {Array.from({ length: 28 }).map((_, index) => {
        const angle = (index / 28) * Math.PI * 2;
        const distance = 120 + (index % 5) * 55;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        return (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              scale: 0,
              x: 0,
              y: 0,
            }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0, 1.3, 0.9, 0],
              x,
              y,
              rotate: index * 35,
            }}
            transition={{
              duration: 1.8,
              delay: index * 0.02,
              ease: "easeOut",
            }}
            className="absolute left-1/2 top-1/2 text-pink-400"
          >
            <Heart
              size={16 + (index % 4) * 7}
              fill="currentColor"
            />
          </motion.div>
        );
      })}
    </div>
  );
}

function Scene07Reveal({ onNext }) {
  const [step, setStep] = useState(0);
  const [explosion, setExplosion] = useState(false);

  const messages = [
    {
      small: "THE ANSWER IS...",
      title: "karena lo bukan cuma seseorang.",
      text: "at least... buat gue.",
      button: "terus gue apa? 👀",
    },
    {
      small: "SO...",
      title: "gue punya sesuatu buat lo.",
      text: "dan mungkin ini alasan sebenarnya kenapa website ini ada.",
      button: "buka ini yaaa",
    },
    {
      small: "READY?",
      title: "3...",
      text: "2...",
      button: "1...",
      countdown: true,
    },
    {
      small: "ALMOST THERE",
      title: "okay...",
      text: "here we go.",
      button: "👀",
      countdown: true,
    },
    {
      small: "SURPRISE ♡",
      title: "this whole thing...",
      text: "was made for you.",
      button: "wait... really? 🥹",
      final: true,
    },
  ];

  const current = messages[step];

  const handleNext = () => {
    if (step < messages.length - 1) {
      const nextStep = step + 1;

      if (nextStep === messages.length - 1) {
        setExplosion(true);

        setTimeout(() => {
          setStep(nextStep);
        }, 500);
      } else {
        setStep(nextStep);
      }

      return;
    }

    onNext();
  };

  return (
    <motion.section
      className="flex min-h-screen items-center justify-center px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
    >
      {explosion && <HeartExplosion />}

      <div className="relative z-10 w-full max-w-3xl">
        {current.final && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              type: "spring",
              stiffness: 130,
              damping: 11,
            }}
            className="mb-10 flex justify-center"
          >
            <HeartBeat size={110} />
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{
              opacity: 0,
              y: 35,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -25,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <p className="text-xs uppercase tracking-[0.4em] text-pink-400/60">
              {current.small}
            </p>

            <h2
              className={`mx-auto mt-6 font-semibold tracking-tight ${
                current.countdown
                  ? "text-6xl sm:text-8xl"
                  : current.final
                    ? "text-4xl sm:text-7xl"
                    : "text-4xl sm:text-6xl"
              }`}
            >
              {current.title}
            </h2>

            <p
              className={`mx-auto mt-7 max-w-xl leading-relaxed ${
                current.countdown
                  ? "text-3xl text-pink-300/80"
                  : current.final
                    ? "text-xl text-pink-200/80 sm:text-2xl"
                    : "text-base text-pink-100/60 sm:text-lg"
              }`}
            >
              {current.text}
            </p>
          </motion.div>
        </AnimatePresence>

        <motion.div
          key={`button-${step}`}
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.45,
          }}
          className="mt-12"
        >
          <SceneButton
            variant={current.final ? "primary" : "secondary"}
            onClick={handleNext}
          >
            {current.button}
          </SceneButton>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Scene07Reveal;