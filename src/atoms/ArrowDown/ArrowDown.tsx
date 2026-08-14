import Image from "next/image";
import styles from "./ArrowDown.module.css";
import { ArrowDownProps } from "./ArrowDown.types";

export default function ArrowDown({
  onClick,
  ...props
}: ArrowDownProps): JSX.Element {
  return (
    <Image
      className={styles.arrowdownstyle}
      width={16}
      height={16}
      alt="Arrow Down"
      src="/icons/arrow-down.svg"
      onClick={onClick}
      data-cy={props["data-cy"] || "arrow-down"}
    />
  );
}
