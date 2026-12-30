import { useState } from "react";
import styles from "./Store.module.css";

const gridSize = 10;

const clues = [
  {
    number: 1,
    word: "VIESTI",
    row: 1,
    col: 0,
    clue: "Saat sellaisen, kun ystävä lähettää sinulle tekstin puhelimeen.",
  },
  {
    number: 2,
    word: "SALASANA",
    row: 1,
    col: 3,
    down: true,
    clue: "Pidät sen omana tietonasi ja käytät sitä kirjautumiseen.",
  },
  {
    number: 3,
    word: "LINKKI",
    row: 3,
    col: 3,
    clue: "Tällaista painamalla siirryt toiselle verkkosivulle.",
  },
  {
    number: 4,
    word: "ESTO",
    row: 5,
    col: 2,
    clue: "Kun asetat tämän epämieluisalle puhelinnumerolle, sen soitot eivät enää tule läpi.",
  },
  {
    number: 5,
    word: "KAKSI",
    row: 3,
    col: 7,
    down: true,
    clue: "_vaiheinen tunnistautuminen",
  },
  {
    number: 6,
    word: "NETTI",
    row: 7,
    col: 3,
    clue: "Arkikielinen nimitys internetille",
  },
  {
    number: 7,
    word: "TILI",
    row: 0,
    col: 8,
    down: true,
    clue: "Tällaiselle kirjaudut yleensä salasanalla ja käyttäjätunnuksella",
  },
  {
    number: 8,
    word: "VIRUS",
    row: 1,
    col: 0,
    down: true,
    clue: "Haittaohjelma, myös esimerkiksi korona_",
  },
];

export default function Crossword() {
  const [solved, setSolved] = useState<number[]>([]);
  const [entry, setEntry] = useState("");
  const [active, setActive] = useState(1);
  const [feedback, setFeedback] = useState("");
  const current = clues.find((clue) => clue.number === active)!;
  const cells = Array.from({ length: gridSize ** 2 }, () => ({
    used: false,
    starts: [] as typeof clues,
    letter: "",
  }));
  for (const clue of clues) {
    const start = clue.row * gridSize + clue.col;
    cells[start].starts.push(clue);
    Array.from(clue.word).forEach((letter, i) => {
      const cell = cells[start + i * (clue.down ? gridSize : 1)];
      cell.used = true;
      if (solved.includes(clue.number)) cell.letter = letter;
    });
  }
  function choose(number: number) {
    setActive(number);
    setEntry("");
    setFeedback("");
  }
  return (
    <>
      <p>
        Valitse vihje ja kirjoita vastaus. Oikea sana paljastaa kirjaimia myös
        risteävistä sanoista.
      </p>
      <div
        className={`${styles.board} ${styles.crossword}`}
        style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}
        aria-hidden="true"
      >
        {cells.map((cell, i) => (
          <span key={i} className={cell.used ? styles.square : undefined}>
            {cell.starts.map((clue) => (
              <span
                key={clue.number}
                className={clue.down ? styles.downNumber : styles.acrossNumber}
              >
                {clue.number}
              </span>
            ))}
            {cell.letter}
          </span>
        ))}
      </div>
      {solved.length < clues.length && (
        <form
          className={styles.form}
          onSubmit={(event) => {
            event.preventDefault();
            if (entry.trim().toLocaleUpperCase("fi") !== current.word) {
              setFeedback(
                "Sana ei vielä täsmää. Tarkista vihje ja kokeile uudelleen.",
              );
              return;
            }
            const next = [...solved, active];
            setSolved(next);
            const remaining = clues.find((clue) => !next.includes(clue.number));
            if (remaining) choose(remaining.number);
            setFeedback(
              remaining
                ? `Oikein! ${current.word} on nyt ruudukossa.`
                : "Hienoa, ratkaisit ristikon!",
            );
          }}
        >
          <label htmlFor="clue">Vihje</label>
          <select
            id="clue"
            value={active}
            onChange={(event) => choose(Number(event.target.value))}
          >
            {clues
              .filter((clue) => !solved.includes(clue.number))
              .map((clue) => (
                <option value={clue.number} key={clue.number}>
                  {clue.number}. {clue.down ? "Pystyyn" : "Vaakaan"}
                </option>
              ))}
          </select>
          <label htmlFor="answer">
            {current.clue} ({current.word.length} kirjainta)
          </label>
          <span>
            Kirjaimet:{" "}
            {Array.from(
              current.word,
              (_, i) =>
                cells[
                  current.row * gridSize + current.col + i * (current.down ? gridSize : 1)
                ].letter || "_",
            ).join(" ")}
          </span>
          <input
            id="answer"
            autoComplete="off"
            value={entry}
            onChange={(event) => setEntry(event.target.value)}
          />
          <button className={styles.button} disabled={!entry.trim()}>
            Tarkista sana
          </button>
        </form>
      )}
      <p role="status">{feedback}</p>
    </>
  );
}
