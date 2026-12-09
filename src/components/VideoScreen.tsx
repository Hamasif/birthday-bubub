import { config } from "../content";

export default function VideoScreen({ onNext }: { onNext: () => void }) {
  return (
    <section className="screen">
      <h1 className="big-title" style={{ fontSize: "clamp(1.9rem, 5vw, 3rem)" }}>
        {config.video.heading}
      </h1>
      <div className="script">{config.video.subtitle}</div>

      {config.video.src ? (
        <div className="video-wrap">
          {/* controls biar bisa pause/play sendiri */}
          <video src={config.video.src} controls playsInline />
        </div>
      ) : (
        <div className="note">
          (Belum ada video — taruh file di <code>public/videos/message.mp4</code>)
        </div>
      )}

      <button className="btn fade-in" onClick={onNext}>
        {config.video.nextButton}
      </button>
    </section>
  );
}
