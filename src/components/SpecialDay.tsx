import { useState } from "react";
import { config } from "../content";

/** Layar akhir: "Your Special Day" + tombol buka hadiah terakhir. */
export default function SpecialDay() {
  const [opened, setOpened] = useState(false);
  const memories = config.specialDay.memories;

  return (
    <section className={opened ? "screen gift-open" : "screen"}>
      <h1 className="big-title">
        {config.specialDay.titleLine1}
        <br />
        {config.specialDay.titleLine2}
      </h1>
      <div className="script">{config.specialDay.subtitle}</div>

      <div className="gift-big fade-in">🎁</div>

      {opened ? (
        <>
          <h2 className="gift-title fade-in">{config.specialDay.giftTitle}</h2>
          <div className="reveal-card fade-in">
            {config.specialDay.revealText}
          </div>
          <div className="gift-wall">
            {memories.map((p, i) => (
              <figure
                key={i}
                className="gift-photo"
                style={
                  {
                    "--tilt": `${p.tilt}deg`,
                    animationDelay: `${i * 0.15}s`,
                  } as React.CSSProperties
                }
              >
                <img
                  src={p.src}
                  alt={p.caption || `kenangan ${i + 1}`}
                  loading="lazy"
                />
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </>
      ) : (
        <button
          className="btn btn-primary fade-in"
          onClick={() => setOpened(true)}
        >
          {config.specialDay.revealButton}
        </button>
      )}
    </section>
  );
}