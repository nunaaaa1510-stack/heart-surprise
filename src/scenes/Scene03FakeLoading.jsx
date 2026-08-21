import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  AlertTriangle,
  RotateCcw,
} from "lucide-react";

import SceneButton from "../components/SceneButton";

function Scene03FakeLoading({ onNext }) {
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (progress >= 89) {
      const timer = setTimeout(() => {
        setError(true);
      }, 1200);

      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setProgress((prev) => {
        if (prev < 20) return prev + 3;
        if (prev < 50) return prev + 5;
        if (prev < 75) return prev + 3;
        if (prev < 89) return prev + 1;

        return prev;
      });
    }, 150);

    return () => clearTimeout(timer);
  }, [progress]);

  if (error) {
    return (
      <motion.section
        className="flex min-h-screen items-center justify-center px-6 text-center"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
          x: [0, -4, 4, -3, 3, 0],
        }}
      >
        <div className="w-full max-w-lg rounded-[2rem] border border-pink-500/20 bg-[#1c0b12]/90 p-8 shadow-2xl backdrop-blur-xl">

          <motion.div
            animate={{
              rotate: [0, -8, 8, -5, 5, 0],
            }}
            transition={{
              duration: 0.5,
            }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-pink-500/10"
          >
            <AlertTriangle
              size={38}
              className="text-pink-400"
            />
          </motion.div>

          <p className="mt-8 text-xs tracking-[0.35em] text-pink-400/60">
            SYSTEM ERROR
          </p>

          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            surprise failed.
          </h2>

          <p className="mt-5 leading-relaxed text-pink-100/60">
            apparently...
            <br />
            your cuteness exceeded the system limit.
          </p>

          <div className="mt-9">
            <SceneButton onClick={onNext}>
              <span className="flex items-center gap-2">
                <RotateCcw size={18} />
                try again
              </span>
            </SceneButton>
          </div>

        </div>
      </motion.section>
    );
  }

  let loadingText = "preparing something special...";

  if (progress > 25) {
    loadingText = "analyzing cuteness level...";
  }

  if (progress > 60) {
    loadingText = "this might take a while...";
  }

  if (progress >= 85) {
    loadingText = "WARNING...";
  }

  return (
    <motion.section
      className="flex min-h-screen items-center justify-center px-6"
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
    >
      <div className="w-full max-w-lg">

        <div className="rounded-[2rem] border border-pink-200/10 bg-white/5 p-8 backdrop-blur-xl">

          <div className="flex items-center justify-between text-sm">

            <span className="text-pink-100/60">
              preparing surprise
            </span>

            <span className="font-medium text-pink-300">
              {progress}%
            </span>

          </div>

          <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/5">

            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-pink-500 to-rose-400"
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 0.2,
              }}
            />

          </div>

          <AnimatePresence mode="wait">

            <motion.p
              key={loadingText}
              initial={{
                opacity: 0,
                y: 5,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -5,
              }}
              className={`mt-6 text-sm ${
                progress >= 85
                  ? "text-pink-400"
                  : "text-pink-100/50"
              }`}
            >
              {loadingText}
            </motion.p>

          </AnimatePresence>

        </div>

      </div>
    </motion.section>
  );
}

export default Scene03FakeLoading;