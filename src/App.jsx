import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import Background from "./components/Background";
import FloatingHearts from "./components/FloatingHearts";
import BackgroundMusic from "./components/BackgroundMusic";

import Scene01Opening from "./scenes/Scene01Opening";
import Scene02Ready from "./scenes/Scene02Ready";
import Scene03FakeLoading from "./scenes/Scene03FakeLoading";
import Scene04SeriousNow from "./scenes/Scene04SeriousNow";
import Scene05Gombalan from "./scenes/Scene05Gombalan";
import Scene06OneLastThing from "./scenes/Scene06OneLastThing";
import Scene07Reveal from "./scenes/Scene07Reveal";
import Scene08FinalMessage from "./scenes/Scene08FinalMessage";

function App() {
  const [scene, setScene] = useState("opening");

  const shouldPlayMusic = scene !== "opening";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#12070c] text-[#fff8fa]">
      <Background />

      <FloatingHearts />

      <BackgroundMusic
        shouldPlay={shouldPlayMusic}
      />

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {scene === "opening" && (
            <Scene01Opening
              key="opening"
              onNext={() => setScene("ready")}
            />
          )}

          {scene === "ready" && (
            <Scene02Ready
              key="ready"
              onNext={() => setScene("loading")}
            />
          )}

          {scene === "loading" && (
            <Scene03FakeLoading
              key="loading"
              onNext={() => setScene("serious")}
            />
          )}

          {scene === "serious" && (
            <Scene04SeriousNow
              key="serious"
              onNext={() => setScene("gombal")}
            />
          )}

          {scene === "gombal" && (
            <Scene05Gombalan
              key="gombal"
              onNext={() => setScene("lastThing")}
            />
          )}

          {scene === "lastThing" && (
            <Scene06OneLastThing
              key="lastThing"
              onNext={() => setScene("reveal")}
            />
          )}

          {scene === "reveal" && (
            <Scene07Reveal
              key="reveal"
              onNext={() => setScene("final")}
            />
          )}

          {scene === "final" && (
            <Scene08FinalMessage
              key="final"
            />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

export default App;