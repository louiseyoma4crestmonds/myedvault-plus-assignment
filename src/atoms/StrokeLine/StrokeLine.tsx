import Image from "next/image";
import styles from "./StrokeLine.module.css";

export default function StrokeLine(): JSX.Element {
  return (
    <div className={styles.style1}>
      <Image
        src="/icons/Vector-2.svg"
        alt=""
        width={2}
        height={14}
        className="self-center"
      />
    </div>
  );
}
