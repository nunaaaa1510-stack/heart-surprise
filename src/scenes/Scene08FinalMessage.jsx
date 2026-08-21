import { useState } from "react";
import {
  Heart,
  Sparkles,
  MousePointerClick,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import HeartBeat from "../components/HeartBeat";


function HeartExplosion() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: 50 }).map((_, index) => {
        const angle = (index / 50) * Math.PI * 2;

        // Biar love menyebar dengan jarak berbeda
        const distance =
          150 + ((index * 47) % 400);

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        return (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              scale: 0,
              x: 0,
              y: 0,
            }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0, 1.5, 1, 0],
              x,
              y,
              rotate: index * 35,
            }}
            transition={{
              duration: 2.2,
              delay: index * 0.02,
              ease: "easeOut",
            }}
            className="absolute left-1/2 top-1/2"
          >
            <Heart
              size={16 + (index % 6) * 8}
              className="fill-pink-400 text-pink-400"
            />
          </motion.div>
        );
      })}
    </div>
  );
}


function Scene08FinalMessage() {
  const [showSecret, setShowSecret] = useState(false);
  const [showExplosion, setShowExplosion] = useState(false);

  const photos = [
    "/images/photo1.jpg",
    "/images/photo2.jpg",
    "/images/photo3.jpg",
    "/images/photo4.jpg",
  ];

  const handleSecretClick = () => {
    // Kalau secret belum muncul
    if (!showSecret) {
      setShowExplosion(true);

      // Secret muncul setelah hearts mulai keluar
      setTimeout(() => {
        setShowSecret(true);
      }, 500);

      // Hapus animation dari DOM setelah selesai
      setTimeout(() => {
        setShowExplosion(false);
      }, 2500);
    } else {
      // Kalau sudah terbuka, klik lagi buat nutup
      setShowSecret(false);
    }
  };

  return (
    <motion.section
      className="flex min-h-screen items-center justify-center px-6 py-16 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="w-full max-w-3xl">

        {/* HEART EXPLOSION */}
        {showExplosion && <HeartExplosion />}


        {/* =========================
            PHOTO MEMORIES
        ========================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.3,
            duration: 0.8,
          }}
        >
          <p className="text-xs uppercase tracking-[0.4em] text-pink-400/50">
            A FEW LITTLE MOMENTS
          </p>

          <h2 className="mt-5 text-3xl font-semibold sm:text-5xl">
            some memories. ♡
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-pink-100/50 sm:text-base">
            mungkin cuma foto biasa.
            tapi entah kenapa, rasanya sayang kalau nggak disimpen di sini.
          </p>

          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:gap-6">
            {photos.map((photo, index) => (
              <motion.div
                key={photo}
                initial={{
                  opacity: 0,
                  y: 30,
                  rotate:
                    index % 2 === 0
                      ? -4
                      : 4,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotate:
                    index % 2 === 0
                      ? -2
                      : 2,
                }}
                transition={{
                  delay: 0.6 + index * 0.15,
                  duration: 0.6,
                }}
                whileHover={{
                  scale: 1.05,
                  rotate: 0,
                }}
                className="overflow-hidden rounded-2xl border border-pink-200/10 bg-white/5 p-2 shadow-xl"
              >
                <img
                  src={photo}
                  alt={`memory ${index + 1}`}
                  className="aspect-square w-full rounded-xl object-cover"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>


        {/* =========================
            FINAL MESSAGE
        ========================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.3,
            duration: 0.8,
          }}
          className="mt-20 rounded-[2rem] border border-pink-200/10 bg-white/5 px-7 py-12 shadow-2xl backdrop-blur-xl sm:px-12"
        >
          <div className="flex justify-center">
            <HeartBeat size={70} />
          </div>

          <p className="mt-10 text-xs uppercase tracking-[0.4em] text-pink-400/60">
            JUST FOR YOU
          </p>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
            okay...
          </h1>

          <div className="mx-auto mt-8 max-w-xl space-y-5 text-left text-base leading-relaxed text-pink-100/70 sm:text-lg">

            <p>
              gue tau ini mungkin cuma sebuah website kecil.
            </p>

            <p>
              cuma kumpulan teks, animasi, tombol yang bisa lo klik,
              dan beberapa gombalan yang mungkin agak maksa 😭
            </p>

            <p>
              tapi gue bikin semuanya dengan satu tujuan sederhana.
            </p>

            <p className="text-center text-xl font-medium text-pink-200 sm:text-2xl">
              buat bikin lo senyum.
            </p>

            <p>
              jadi kalau dari semua bagian yang barusan lo lewatin,
              ada satu aja yang berhasil bikin lo senyum sedikit...
            </p>

            <p className="text-center text-xl font-medium text-pink-300 sm:text-2xl">
              then i think this was worth making. ♡
            </p>

          </div>
        </motion.div>


        {/* =========================
            ONE MORE THING BUTTON
        ========================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 2,
          }}
          className="mt-16"
        >
          <motion.button
            onClick={handleSecretClick}
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.96,
            }}
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              y: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="group relative inline-flex flex-col items-center justify-center gap-3 rounded-3xl border border-pink-300/20 bg-pink-400/10 px-8 py-5 text-pink-100 shadow-xl transition hover:bg-pink-400/20"
          >
            {/* GLOW */}
            <div className="absolute inset-0 -z-10 rounded-3xl bg-pink-400/10 blur-xl transition group-hover:bg-pink-400/20" />

            <motion.div
              animate={{
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >
              <Sparkles
                size={24}
                className="text-pink-300"
              />
            </motion.div>

            <span className="text-base font-medium">
              psst... one more thing.
            </span>

            <span className="flex items-center gap-2 text-xs text-pink-200/50">
              <MousePointerClick size={14} />
              click me ♡
            </span>
          </motion.button>

          <p className="mt-4 text-xs text-pink-100/25">
            yes, this is actually a button 😭
          </p>
        </motion.div>


        {/* =========================
            SECRET MESSAGE
        ========================== */}

        <AnimatePresence>
          {showSecret && (
            <motion.div
              initial={{
                opacity: 0,
                y: 25,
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
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 14,
              }}
              className="mx-auto mt-10 max-w-lg rounded-3xl border border-pink-300/20 bg-pink-400/10 p-8 shadow-2xl backdrop-blur-xl"
            >
              <motion.div
                initial={{
                  scale: 0,
                }}
                animate={{
                  scale: 1,
                }}
                transition={{
                  type: "spring",
                  delay: 0.2,
                }}
              >
                <Heart
                  className="mx-auto fill-pink-400 text-pink-400"
                  size={38}
                />
              </motion.div>

              <p className="mt-6 text-xl leading-relaxed text-pink-100 sm:text-2xl">
                i hope you know
                <br />
                how special you are.
              </p>

              <p className="mt-4 text-sm text-pink-200/50">
                even if you don't believe it sometimes. ♡
              </p>
            </motion.div>
          )}
        </AnimatePresence>


        {/* =========================
            FOOTER
        ========================== */}

        <div className="mt-14 pb-6">
          <p className="text-sm text-pink-100/30">
            made with questionable coding skills...
          </p>

          <p className="mt-2 text-sm text-pink-300/60">
            but a very serious intention. ♡
          </p>
        </div>

      </div>
    </motion.section>
  );
}

export default Scene08FinalMessage;