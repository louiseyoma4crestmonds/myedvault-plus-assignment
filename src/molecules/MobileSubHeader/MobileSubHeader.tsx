import Image from "next/image";
import styles from "./MobileSubHeader.module.css";

export default function MobileSubHeader(): JSX.Element {
  return (
    <div className={styles.style1}>
      <Image
        className={styles.style2}
        width={24}
        height={24}
        alt=""
        src="/icons/mobile-menu.svg"
      />
      <div className={styles.style3}>
        <div className={styles.style4}>
          <Image
            className={styles.style5}
            height={40}
            width={40}
            alt=""
            src="/icons/mobile-user-square.svg"
          />
        </div>
      </div>
    </div>
  );
}
