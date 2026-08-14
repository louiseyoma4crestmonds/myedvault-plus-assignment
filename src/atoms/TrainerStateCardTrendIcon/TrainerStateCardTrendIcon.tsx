import Image from "next/image";
import { Props } from "./TrainerStateCardTrendIcon.types";
import styles from "./TrainerStateCardTrendIcon.module.css";

export default function TrainerStateCardTrendIcon({
  trend,
}: Props): JSX.Element {
  return (
    <Image
      width={10}
      height={10}
      alt=""
      src={`/icons/arrow-${trend}.svg`}
      className={styles.style1}
    />
  );
}
