import Image from "next/image";
import styles from "./SavingModal.module.css";

export default function SavingModal(): JSX.Element {
  return (
    <div className={styles.container}>
      <div className={styles.imageWrapper}>
        <Image
          src="/icons/loading.gif"
          alt="Saving..."
          width={106}
          height={106}
        />
      </div>
      <div className={styles.text}>Saving</div>
    </div>
  );
}
