import Image from "next/image";
import styles from "./LearnersBreadCrunIcon.module.css";

interface LearnersBreadCrumbIconProps {
  href: string;
  className?: string;
}

export default function LearnersBreadCrumbIcon({
  href,
  className = "",
}: LearnersBreadCrumbIconProps): JSX.Element {
  return (
    <a href={href} className={`${styles.style1} ${className}`}>
      <Image
        src="/icons/headerDirection.svg"
        width={21}
        height={21}
        alt="Direction icon"
      />
    </a>
  );
}
