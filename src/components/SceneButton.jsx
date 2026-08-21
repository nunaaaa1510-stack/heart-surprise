import { motion } from "framer-motion";

function SceneButton({
  children,
  onClick,
  variant = "primary",
}) {
  const styles = {
    primary:
      "bg-pink-400 text-[#250b16] hover:bg-pink-300",

    secondary:
      "border border-pink-300/20 bg-pink-400/10 text-pink-50 hover:bg-pink-400/20",
  };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.96,
      }}
      className={`rounded-full px-8 py-3 text-sm font-medium transition ${styles[variant]}`}
    >
      {children}
    </motion.button>
  );
}

export default SceneButton;