import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import SceneButton from "../components/SceneButton";

function Scene06OneLastThing({ onNext }) {
  const [step, setStep] = useState(0);

  const messages = [
    {
      small: "okay okay...",
      title: "that's enough gombalan for now 😭",
      text: "gue tau. tadi agak cringe.",
      button: "banget 😭",
    },
    {
      small: "BUT...",
      title: "gue belum selesai.",
      text: "sebenernya, ada alasan kenapa gue repot-repot bikin semua ini.",
      button: "nah loh apa tuh? 👀",
    },
    {
      small: "ONE LAST THING",
      title: "coba pikirin deh...",
      text: "dari semua orang yang bisa aja buka website ini...",
      button: "iyaa? 🤨",
    },
    {
      small: "EXACTLY.",
      title: "kenapa harus lo?",
      text: "kenapa gue bikin semua ini, dan kenapa sekarang lo yang lagi duduk di depan layar ini?",
      button: "kenapa? 👀",
    },
  ];

  const current = messages[step];

  const handleNext = () => {
    if (step < messages.length - 1) {
      setStep((prev) => prev + 1);
      return;
    }

    onNext();
  };

  return (
    <motion.section
      className="flex min-h-screen items-center justify-center px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <p className="text-xs uppercase tracking-[0.4em] text-pink-400/50">
              {current.small}
            </p>

            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
              {current.title}
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-pink-100/60 sm:text-lg">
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
            delay: 0.5,
          }}
          className="mt-12"
        >
          <SceneButton
            variant="secondary"
            onClick={handleNext}
          >
            {current.button}
          </SceneButton>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Scene06OneLastThing;