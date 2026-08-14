import Image from "next/image";
import styles from "./UnpinFromTopOption.module.css";

export default function UnpinFromTopOption(): JSX.Element {
  return (
    <div className={styles.style1}>
      <Image src="/icons/unpin.svg" width={16} height={16} alt="Unpin icon" />
      <div className={styles.style2}>Unpin from Top</div>
    </div>
  );
}
