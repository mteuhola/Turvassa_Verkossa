import coin from "../assets/kyberkolikko.svg";
import styles from "./CoinAmount.module.css";

export default function CoinAmount({
  amount,
  reward = false,
}: {
  amount: number;
  reward?: boolean;
}) {
  const label = reward
    ? `Ansaitsit ${amount} kyberkolikkoa`
    : `Saldo: ${amount} kyberkolikkoa`;
  return (
    <span className={styles.amount} role="img" aria-label={label} title={label}>
      {reward ? `+${amount}` : amount}
      <img src={coin} alt="" width="32" height="32" />
    </span>
  );
}
