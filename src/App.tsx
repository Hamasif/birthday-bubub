import { useState } from "react";
import StarField from "./components/StarField";
import Countdown from "./components/Countdown";
import Letter from "./components/Letter";
import Gallery from "./components/Gallery";
import VideoScreen from "./components/VideoScreen";
import SpecialDay from "./components/SpecialDay";

type Step = "countdown" | "letter" | "gallery" | "video" | "special";

export default function App() {
  const [step, setStep] = useState<Step>("countdown");

  return (
    <>
      <StarField />
      {step === "countdown" && (
        <Countdown key="cd" onOpen={() => setStep("letter")} />
      )}
      {step === "letter" && <Letter onNext={() => setStep("gallery")} />}
      {step === "gallery" && <Gallery onNext={() => setStep("video")} />}
      {step === "video" && <VideoScreen onNext={() => setStep("special")} />}
      {step === "special" && <SpecialDay />}
    </>
  );
}
