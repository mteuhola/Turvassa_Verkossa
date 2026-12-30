import Navbar from "../../components/Navbar";
import type { TextSizeProps } from "../../components/TextSizeControl";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { puzzles, puzzlePrice, goldAvailable, goldPrice, type GoldTheme, type PuzzleId } from "../../progress/wallet";
import coin from "../../assets/kyberkolikko.svg";
import Crossword from "./Crossword";
import WordSearch from "./WordSearch";
import page from "../CourseSelection/CourseSelection.module.css";
import styles from "./Store.module.css";

interface StoreProps extends TextSizeProps {
  gold: GoldTheme;
  changeGold: (expected: GoldTheme) => Promise<boolean>;
  balance: number;
  purchases: PuzzleId[];
  buyPuzzle: (id: PuzzleId, price: number) => Promise<boolean>;
}

export default function Store({
  balance,
  purchases,
  buyPuzzle,
  gold,
  changeGold,
  ...textSizeProps
}: StoreProps) {
  const [params] = useSearchParams();
  const active = purchases.find((id) => id === params.get("puzzle"));
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const price = puzzlePrice(purchases.length);
  async function updateGold() {
    setPending(true);
    try {
      const changed = await changeGold(gold);
      setMessage(changed
        ? gold === "on" ? "Kultainen etusivu poistettu käytöstä." : "Kultainen etusivu otettu käyttöön."
        : "Tietosi päivittyivät. Tarkista saldo ja teeman tila.");
    } catch {
      setMessage("Muutos ei onnistunut. Kokeile uudelleen.");
    } finally {
      setPending(false);
    }
  }
  async function buy(id: PuzzleId) {
    setPending(true);
    try {
      const bought = await buyPuzzle(id, price);
      setMessage(
        bought
          ? `${puzzles[id]} on nyt käytössäsi.`
          : "Tietosi päivittyivät. Tarkista saldo ja hinta.",
      );
    } catch {
      setMessage("Osto ei onnistunut. Kokeile uudelleen.");
    } finally {
      setPending(false);
    }
  }
  return (
    <div className={page.root}>
      <Navbar
        {...textSizeProps}
        backTo={active ? "/kauppa" : "/"}
        backLabel={active ? "Takaisin kauppaan" : "Takaisin kursseihin"}
      />
      <main className={`${page.main} ${styles.main}`} data-puzzle={active}>
        <header className={page.hero}>
          <h1>{active ? puzzles[active] : "Kolikkokauppa"}</h1>
          {!active && purchases.length < 2 && (
            <p>
              Valitse kumpi tahansa lisätehtävä ensin. Ensimmäinen hankkimasi tehtävä maksaa 50
              kolikkoa ja toinen 100. Voit pelata hankittuja tehtäviä uudelleen.
            </p>
          )}
        </header>
        {active === "crossword" ? (
          <Crossword />
        ) : active === "wordsearch" ? (
          <WordSearch />
        ) : (
          <>
            {(Object.keys(puzzles) as PuzzleId[]).map((id) => (
              <section key={id} className={styles.product}>
                <div>
                  <h2>{puzzles[id]}</h2>
                  <p>
                    {id === "crossword"
                      ? "Ratkaise tietoturvaan liittyvät sanat vihjeiden avulla."
                      : "Etsi ruudukkoon piilotetut sanat."}
                  </p>
                </div>
                {purchases.includes(id) ? (
                  <Link
                    className={styles.button}
                    to={`?puzzle=${id}`}
                    aria-label={`Avaa ${puzzles[id].toLowerCase()}`}
                  >
                    Avaa tehtävä
                  </Link>
                ) : (
                  <div>
                    <button
                      className={styles.button}
                      disabled={pending || balance < price}
                      onClick={() => void buy(id)}
                      aria-label={`Osta ${puzzles[id].toLowerCase()}, ${price} kyberkolikkoa`}
                    >
                      Vaihda kolikoilla · {price}{" "}
                      <img src={coin} alt="" width="24" height="24" />
                    </button>
                    {balance < price && (
                      <p className={styles.shortfall}>
                        Tarvitset vielä {price - balance} kolikkoa.
                      </p>
                    )}
                  </div>
                )}
              </section>
            ))}
            {goldAvailable(purchases) && (
              <section className={styles.product}>
                <div>
                  <h2>Kultainen etusivu</h2>
                  <p>Etusivu saa kultaisen taustan.</p>
                </div>
                <div>
                  <button className={styles.button} disabled={pending || (gold === "unowned" && balance < goldPrice)} onClick={() => void updateGold()}>
                    {gold === "unowned" ? <>Vaihda kolikoilla · {goldPrice} <img src={coin} alt="kyberkolikkoa" width="24" height="24" /></> :
                      gold === "on" ? "Poista käytöstä" : "Ota käyttöön"}
                  </button>
                  {gold === "unowned" && balance < goldPrice && <p className={styles.shortfall}>Tarvitset vielä {goldPrice - balance} kolikkoa.</p>}
                </div>
              </section>
            )}
            <p role="status">{message}</p>
          </>
        )}
      </main>
    </div>
  );
}
