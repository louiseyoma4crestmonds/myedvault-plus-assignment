import Image from "next/image";
import styles from "./PinToTopOption.module.css";

export default function PinToTopOption(): JSX.Element {
  return (
    <div className={styles.style1}>
      <Image src="/icons/pin.svg" width={16} height={16} alt="Pin icon" />
      <div className={styles.style2}>Pin to Top</div>
    </div>
  );
}
