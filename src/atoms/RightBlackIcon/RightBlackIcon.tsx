import Image from "next/image";
import styles from "./RightBlackIcon.module.css";

interface RightBlackIconProps {
  href?: string;
  className?: string;
  text?: string;
}

export default function RightBlackIcon({
  href = "/assignment/learner/assignments",
  className = "",
  text = "View Details",
}: RightBlackIconProps): JSX.Element {
  return (
    <a href={href} className={`${styles.linkWrapper} ${className}`}>
      <div className={styles.linkText}>{text}</div>
      <div className={styles.iconWrapper}>
        <Image
          src="/icons/blackArrowRight.svg"
          alt="Right Arrow"
          width={16}
          height={16}
        />
      </div>
    </a>
  );
}
