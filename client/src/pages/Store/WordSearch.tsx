import { useState } from "react";
import styles from "./Store.module.css";

const rows = [
  "LUKKOAT",
  "AIVOEMI",
  "RDNEROL",
  "EAAKTVI",
  "TOUKKAA",
  "AROTLIS",
  "AVIESTI",
];
const words = ["LUKKO", "TILI", "LINKKI", "VIESTI", "TOUKKA", "KORVA", "UIDA"];

function lineBetween(start: number, end: number) {
  const dx = (end % 7) - (start % 7);
  const dy = Math.floor(end / 7) - Math.floor(start / 7);
  if (dx && dy && Math.abs(dx) !== Math.abs(dy)) return [];
  const step = Math.sign(dx) + 7 * Math.sign(dy);
  return Array.from(
    { length: Math.max(Math.abs(dx), Math.abs(dy)) + 1 },
    (_, i) => start + i * step,
  );
}

export default function WordSearch() {
  const [start, setStart] = useState<number | null>(null);
  const [found, setFound] = useState<Record<string, number[]>>({});
  const [feedback, setFeedback] = useState("");
  const letters = rows.join("");
  const finished = Object.keys(found).length === words.length;
  function select(index: number) {
    if (start === null) {
      setStart(index);
      setFeedback("Valitse nyt sanan viimeinen kirjain.");
      return;
    }
    const cells = lineBetween(start, index);
    const text = cells.map((cell) => letters[cell]).join("");
    const word = words.find(
      (word) => word === text || word === [...text].reverse().join(""),
    );
    setStart(null);
    if (!word || found[word]) {
      setFeedback(
        word
          ? "Löysit tämän sanan jo."
          : "Kokeile uudelleen. Valitse ensin sanan alkukirjain.",
      );
      return;
    }
    const next = { ...found, [word]: cells };
    setFound(next);
    setFeedback(
      Object.keys(next).length === words.length
        ? "Hienoa, löysit kaikki sanat!"
        : `Löysit sanan ${word}!`,
    );
  }
  return (
    <>
      <p>
        Etsi sanat vaakaan, pystyyn tai vinottain. Valitse sanan ensimmäinen ja
        viimeinen kirjain.
      </p>
      <ul className={styles.words}>
        {words.map((word) => (
          <li key={word}>{found[word] ? <s>{word}</s> : word}</li>
        ))}
      </ul>
      <div className={styles.board} role="group" aria-label="Sanahaun ruudukko">
        {Array.from(letters, (letter, i) => (
          <button
            key={i}
            className={styles.square}
            disabled={finished}
            aria-pressed={start === i}
            data-found={Object.values(found).some((cells) => cells.includes(i))}
            aria-label={`Rivi ${Math.floor(i / 7) + 1}, sarake ${(i % 7) + 1}: ${letter}`}
            onClick={() => select(i)}
          >
            {letter}
          </button>
        ))}
      </div>
      <p role="status">{feedback}</p>
    </>
  );
}
