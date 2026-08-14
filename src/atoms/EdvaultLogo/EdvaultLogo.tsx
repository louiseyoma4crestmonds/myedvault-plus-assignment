import Image from "next/image";
import styles from "./EdvaultLogo.module.css";

export default function EdvaultLogo(): JSX.Element {
  return (
    <div>
      <Image
        className={styles.Logosize}
        width={140}
        height={26}
        alt=""
        src="/images/myedvaultlogo.svg"
      />
    </div>
  );
}
