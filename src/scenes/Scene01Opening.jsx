import { motion } from "framer-motion";
import HeartBeat from "../components/HeartBeat";
import SceneButton from "../components/SceneButton";

function Scene01Opening({ onNext }) {
  return (
    <motion.section
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
      }}
      transition={{
        duration: 0.6,
      }}
    >
      <HeartBeat />

      <motion.h1
        initial={{
          opacity: 0,
          y: 18,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.3,
        }}
        className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        hey...
      </motion.h1>

      <motion.p
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 0.9,
        }}
        className="mt-4 text-base text-pink-100/70 sm:text-lg"
      >
        i made something for you. ♡
      </motion.p>

      <motion.p
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1.35,
        }}
        className="mt-1 text-sm italic text-pink-200/40"
      >
        and i think you should see it.
      </motion.p>

      <motion.div
        initial={{
          opacity: 0,
          y: 14,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1.8,
        }}
        className="mt-10"
      >
        <SceneButton
          variant="secondary"
          onClick={onNext}
        >
          open it ♡
        </SceneButton>
      </motion.div>
    </motion.section>
  );
}

export default Scene01Opening;