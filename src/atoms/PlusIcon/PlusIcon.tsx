import Image from "next/image";
import styles from "./PlusIcon.module.css";

export default function PlusIcon(): JSX.Element {
  return (
    <Image
      className={styles.style1}
      alt=""
      width={16}
      height={16}
      src="/icons/sasplus.svg"
    />
  );
}
