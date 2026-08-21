import { useEffect, useRef, useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

function BackgroundMusic({ shouldPlay }) {
  const audioRef = useRef(null);

  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !shouldPlay) return;

    audio.volume = 0.25;

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        console.log("Audio membutuhkan interaksi user.");
      });
  }, [shouldPlay]);

  const togglePlay = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="auto"
        src="/music/those-eyes.mp3"
      />

      {shouldPlay && (
        <div className="fixed bottom-6 right-6 z-50">
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 10,
                  scale: 0.95,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 10,
                  scale: 0.95,
                }}
                className="absolute bottom-16 right-0 w-64 rounded-2xl border border-pink-200/10 bg-[#1a0b12]/90 p-4 shadow-2xl backdrop-blur-xl"
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={
                      isPlaying
                        ? {
                            scale: [1, 1.08, 1],
                          }
                        : {}
                    }
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                    }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-400/15 text-pink-300"
                  >
                    <Music size={20} />
                  </motion.div>

                  <div className="text-left">
                    <p className="text-xs text-pink-100/40">
                      NOW PLAYING
                    </p>

                    <p className="mt-1 text-sm font-medium text-pink-100">
                      Those Eyes
                    </p>

                    <p className="text-xs text-pink-200/50">
                      New West
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={togglePlay}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-pink-400/15 py-2 text-sm text-pink-200 transition hover:bg-pink-400/25"
                  >
                    {isPlaying ? (
                      <>
                        <Pause size={15} />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play size={15} />
                        Play
                      </>
                    )}
                  </button>

                  <button
                    onClick={toggleMute}
                    className="flex w-11 items-center justify-center rounded-xl bg-white/5 text-pink-200 transition hover:bg-white/10"
                  >
                    {isMuted ? (
                      <VolumeX size={17} />
                    ) : (
                      <Volume2 size={17} />
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            onClick={() => setIsOpen((prev) => !prev)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-pink-200/10 bg-[#1a0b12]/80 text-pink-300 shadow-xl backdrop-blur-xl"
          >
            <motion.div
              animate={
                isPlaying
                  ? {
                      rotate: [0, 360],
                    }
                  : {}
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Music size={19} />
            </motion.div>
          </motion.button>
        </div>
      )}
    </>
  );
}

export default BackgroundMusic;