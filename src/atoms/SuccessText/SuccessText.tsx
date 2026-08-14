import { SuccessTextProps } from "./SuccessText.types";
import styles from "./SuccessText.module.css";

export default function SuccessText({ text }: SuccessTextProps): JSX.Element {
  return <div className={styles.style1}>{text}</div>;
}
