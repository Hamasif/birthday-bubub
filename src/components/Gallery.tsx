import { config } from "../content";

/** Galeri foto polaroid miring yang jatuh satu per satu. */
export default function Gallery({ onNext }: { onNext: () => void }) {
  return (
    <section className="screen">
      <h1 className="big-title" style={{ fontSize: "clamp(1.9rem, 5vw, 3rem)" }}>
        {config.gallery.heading}
      </h1>
      <div className="script">{config.gallery.subtitle}</div>

      <div className="polaroid-wall">
        {config.gallery.photos.map((p, i) => (
          <figure
            key={i}
            className="polaroid"
            style={
              {
                "--tilt": `${p.tilt}deg`,
                animationDelay: `${i * 0.25}s`,
              } as React.CSSProperties
            }
          >
            <img src={p.src} alt={p.caption || `foto ${i + 1}`} loading="lazy" />
            <figcaption className="caption">{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      <button className="btn fade-in" onClick={onNext}>
        {config.gallery.nextButton}
      </button>
    </section>
  );
}
