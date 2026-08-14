import Image from "next/image";
import styles from "./Book.module.css";

export default function Book(): JSX.Element {
  return (
    <Image
      className={styles.style1}
      alt=""
      width={128}
      height={128}
      src="/images/book.svg"
    />
  );
}
