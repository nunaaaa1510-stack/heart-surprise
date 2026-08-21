import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import HeartBeat from "../components/HeartBeat";
import SceneButton from "../components/SceneButton";

function Scene05Gombalan({ onNext }) {
  const [step, setStep] = useState(0);

  const messages = [
    {
      label: "QUESTION #01",
      title: "katanya jantung itu cuma punya satu tugas.",
      text: "dan gue rasa lo udah tau jawabannya.",
      button: "apa tuh? 👀",
    },
    {
      label: "WELL...",
      title: "mompa darah.",
      text: "simple banget kan?",
      button: "terus? 🤨",
    },
    {
      label: "BUT MINE...",
      title: "kayaknya beda.",
      text: "gue baru sadar setelah ketemu seseorang.",
      button: "beda gimana? 👀",
    },
    {
      label: "I THINK...",
      title: "punya gue agak rusak.",
      text: "soalnya ada satu hal yang selalu bikin dia kerja lebih keras.",
      button: "apaan dah 😭",
    },
    {
      label: "ERROR FOUND ♡",
      title: "karena dia selalu deg-degan...",
      text: "setiap ada lo.",
      button: "anjay gombal 😭",
      final: true,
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
      exit={{ opacity: 0, scale: 0.98 }}
    >
      <div className="w-full max-w-2xl">
        {current.final ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 10,
            }}
            className="mb-10 flex justify-center"
          >
            <HeartBeat size={100} />
          </motion.div>
        ) : (
          <div className="mb-10 flex justify-center">
            <HeartBeat size={48} />
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{
              opacity: 0,
              y: 30,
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
              duration: 0.5,
            }}
          >
            <p className="text-xs uppercase tracking-[0.35em] text-pink-400/60">
              {current.label}
            </p>

            <h2
              className={`mx-auto mt-6 max-w-3xl font-semibold tracking-tight ${
                current.final
                  ? "text-4xl sm:text-6xl"
                  : "text-3xl sm:text-5xl"
              }`}
            >
              {current.title}
            </h2>

            <p
              className={`mx-auto mt-6 max-w-xl leading-relaxed ${
                current.final
                  ? "text-lg text-pink-200/80 sm:text-xl"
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

export default Scene05Gombalan;