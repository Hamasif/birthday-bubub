import { useEffect, useState } from "react";
import { config } from "../content";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function diff(): Parts {
  const ms = Math.max(0, new Date(config.birthday).getTime() - Date.now());
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor(ms / 3600000) % 24,
    minutes: Math.floor(ms / 60000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Satu jendela digit: strip 0–9 yang bergulir ke angka aktif. */
function RollDigit({ digit, delay }: { digit: number; delay: number }) {
  // intro: angka berputar cepat dulu, lalu settle ke nilai asli
  const [spinning, setSpinning] = useState(true);
  const [val, setVal] = useState(() => Math.floor(Math.random() * 10));

  useEffect(() => {
    const duration = 800 + Math.random() * 800;
    const start = performance.now();
    const id = setInterval(() => {
      if (performance.now() - start >= duration) {
        setSpinning(false);
        clearInterval(id);
      } else {
        setVal(Math.floor(Math.random() * 10));
      }
    }, 55);
    return () => clearInterval(id);
  }, []);

  const shown = spinning ? val : digit;

  return (
    <span className="cd-digit">
      <span
        className={spinning ? "cd-strip cd-strip--spin" : "cd-strip"}
        style={
          {
            transform: `translateY(-${shown * 10}%)`,
            "--delay": `${delay}s`,
          } as React.CSSProperties
        }
      >
        {Array.from({ length: 10 }, (_, d) => (
          <span key={d} className="cd-strip-item">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function Countdown({ onOpen }: { onOpen: () => void }) {
  const [t, setT] = useState<Parts>(diff);
  const ready =
    config.countdown.previewUnlock ||
    t.days + t.hours + t.minutes + t.seconds === 0;

  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000);
    return () => clearInterval(id);
  }, []);

  const units: [number, string][] = [
    [t.days, config.countdown.units.days],
    [t.hours, config.countdown.units.hours],
    [t.minutes, config.countdown.units.minutes],
    [t.seconds, config.countdown.units.seconds],
  ];

  return (
    <section className="screen intro-flow">
      <div className="eyebrow">{config.countdown.label}</div>
      <h1 className="big-title">
        {config.countdown.titleLine1}
        <br />
        {config.countdown.titleLine2}
      </h1>
      <div className="script">{config.countdown.subtitle}</div>

      <div className="countdown-row">
        {units.map(([value, label], i) => (
          <span key={label} style={{ display: "contents" }}>
            {i > 0 && <span className="cd-colon">:</span>}
            <span className="cd-box">
              <div className="cd-digits">
                {pad(value)
                  .split("")
                  .map((d, di) => (
                    <RollDigit
                      key={di}
                      digit={Number(d)}
                      delay={di * 0.06}
                    />
                  ))}
              </div>
              <div className="cd-label">{label}</div>
            </span>
          </span>
        ))}
      </div>

      <div className="note">
        {ready ? config.countdown.note : config.countdown.waitingText}
      </div>

      <button className="btn btn-primary" disabled={!ready} onClick={onOpen}>
        {config.countdown.openButton}
      </button>
    </section>
  );
}