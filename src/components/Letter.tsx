import { useEffect, useMemo, useRef, useState } from "react";
import { config } from "../content";

/** Surat dengan efek diketik seperti di video. */
export default function Letter({ onNext }: { onNext: () => void }) {
  const full =
    config.letter.greeting + "\n\n" + config.letter.paragraphs.join("\n\n");
  const lines = useMemo(
    () => full.split("\n").map((line) => (line === "" ? " " : line)),
    [full]
  );
  const [n, setN] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);
  const done = n >= full.length;

  // efek ketik halus: 1 karakter per frame raf (~55 karakter/detik)
  useEffect(() => {
    if (done) return;
    let frame = 0;
    let last = 0;
    const step = (time: number) => {
      if (time - last >= 18) {
        setN((v) => Math.min(v + 1, full.length));
        last = time;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [done, full.length]);

  // auto-scroll halus mengikuti caret (bukan lompat ke bawah)
  useEffect(() => {
    caretRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  }, [n]);

  // potong teks sesuai jumlah karakter yang sudah diketik, per baris
  let remaining = n;
  const shownLines = lines.map((line) => {
    if (remaining <= 0) return "";
    const out = line.slice(0, remaining);
    remaining -= line.length;
    return out;
  });

  return (
    <section className="screen">
      <h1 className="big-title">{config.letter.heading}</h1>
      <div className="card card-in" ref={boxRef}>
        {shownLines.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
        {!done && <span className="caret" ref={caretRef} />}
      </div>
      {done && (
        <button className="btn fade-in" onClick={onNext}>
          {config.letter.nextButton}
        </button>
      )}
    </section>
  );
}