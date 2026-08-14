import { Props } from "./TrainerStateCardValue.types";
import styles from "./TrainerStateCardValue.module.css";

export default function TrainerStateCardValue({ value }: Props): JSX.Element {
  return <b className={styles.style1}>{value}</b>;
}
