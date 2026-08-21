import { useState } from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";

import HeartBeat from "../components/HeartBeat";
import SceneButton from "../components/SceneButton";

function Scene04SeriousNow({ onNext }) {
  const [step, setStep] = useState(0);

  const messages = [
    {
      small: "okay...",
      title: "serious now.",
      text: "sebenernya gue bikin ini karena ada sesuatu yang pengen gue bilang.",
      button: "what is it? 👀",
    },

    {
      small: "hmm...",
      title: "agak susah juga ternyata.",
      text: "karena beberapa hal kayaknya lebih gampang dirasain daripada dijelasin.",
      button: "okay... lanjut",
    },

    {
      small: "but...",
      title: "i'll try anyway.",
      text: "jadi, siapin diri lo. karena setelah ini mungkin bakal sedikit cringe 😭",
      button: "gue siap 😭",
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
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      transition={{
        duration: 0.8,
      }}
    >
      <div className="w-full max-w-2xl">

        <div className="mb-8 flex justify-center">
          <HeartBeat size={42} />
        </div>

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

            <p className="text-sm uppercase tracking-[0.35em] text-pink-400/60">
              {current.small}
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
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

export default Scene04SeriousNow;