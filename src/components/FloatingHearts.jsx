import { Heart } from "lucide-react";
import { motion } from "framer-motion";

function FloatingHearts() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 12 }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute text-pink-300/10"
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 23 + 8) % 100}%`,
          }}
          animate={{
            y: [0, -18, 0],
            rotate: [0, 8, 0],
          }}
          transition={{
            duration: 4 + (index % 3),
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.15,
          }}
        >
          <Heart
            size={18 + (index % 4) * 8}
            fill="currentColor"
          />
        </motion.div>
      ))}
    </div>
  );
}

export default FloatingHearts;