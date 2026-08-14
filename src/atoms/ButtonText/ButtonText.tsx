import styles from "./ButtonText.module.css";

import { ButtonTextProps } from "./ButtonText.types";

export default function ButtonText({ text }: ButtonTextProps): JSX.Element {
  return <div className={styles.style1}>{text}</div>;
}
