import { Heart } from "lucide-react";
import { motion } from "framer-motion";

function HeartBeat({ size = 90 }) {
  return (
    <motion.div
      animate={{
        scale: [1, 1.13, 1],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Heart
        size={size}
        className="fill-pink-400 text-pink-400 drop-shadow-[0_0_35px_rgba(244,114,182,0.6)]"
      />
    </motion.div>
  );
}

export default HeartBeat;