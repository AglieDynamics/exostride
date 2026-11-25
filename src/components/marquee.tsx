import styles from "./marquee.module.css";

const words = ["CLIMB", "RUN", "EVERYDAY", "WORK", "STRIDEMIND AI"];

export function Marquee() {
  // The list is rendered twice so the track can loop seamlessly by sliding exactly half its width.
  const track = [...words, ...words];

  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track}>
        {track.map((word, index) => (
          <span key={index} className={styles.word}>
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}
