import styles from "./TrainerStateCardTitle.module.css";
import { Props } from "./TrainerStateCardTitle.types";

export default function TrainerStateCardTitle({ label }: Props): JSX.Element {
  return <div className={styles.style1}>{label}</div>;
}
