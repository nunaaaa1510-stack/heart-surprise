import { useState } from "react";
import { motion } from "framer-motion";
import SceneButton from "../components/SceneButton";

function Scene02Ready({ onNext }) {
  const [text, setText] = useState("not really");

  const handleNotReady = () => {
    const texts = {
      "not really": "really? 👀",
      "really? 👀": "come on 😭",
      "come on 😭": "okay okay...",
      "okay okay...": "fine 😔",
      "fine 😔": "yes please 😭",
    };

    setText(texts[text] || "not really");
  };

  return (
    <motion.section
      className="flex min-h-screen items-center justify-center px-6 text-center"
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
        y: -30,
      }}
    >
      <div className="w-full max-w-md rounded-[2rem] border border-pink-200/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">

        <p className="text-sm tracking-[0.2em] text-pink-300/50">
          BEFORE WE CONTINUE
        </p>

        <h2 className="mt-5 text-3xl font-semibold">
          are you ready?
        </h2>

        <p className="mt-3 text-sm text-pink-100/55">
          i promise this won't be too weird. probably.
        </p>

        <div className="mt-9 flex flex-col gap-3">

          <SceneButton onClick={onNext}>
            yes ♡
          </SceneButton>

          <SceneButton
            variant="secondary"
            onClick={handleNotReady}
          >
            {text}
          </SceneButton>

        </div>

      </div>
    </motion.section>
  );
}

export default Scene02Ready;