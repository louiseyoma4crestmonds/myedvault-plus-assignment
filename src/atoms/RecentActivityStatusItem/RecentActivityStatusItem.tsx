import { useRouter } from "next/router";
import classNames from "classnames";
import styles from "./RecentActivityStatusItem.module.css";
import { AssignmentItemProps } from "./RecentActivityStatusItem.types";

export default function RecentActivityStatusItem({
  label,
  href,
  align = "start",
  mobileAlign,
  dataCy,
  className = "", // Add className prop with empty default
}: AssignmentItemProps): JSX.Element {
  const router = useRouter();

  const handleClick = () => {
    if (href) {
      router.push(href);
    }
  };

  const getAlignmentClasses = () => {
    const baseAlign = `justify-${align}`;
    if (mobileAlign && mobileAlign !== align) {
      return `justify-${mobileAlign} sm:${baseAlign}`;
    }
    return baseAlign;
  };

  return (
    <button
      type="button"
      className={classNames(styles.style1, className)}
      onClick={handleClick}
      data-cy={dataCy}
    >
      <div className={`${styles.style2} ${getAlignmentClasses()}`}>
        <div className={styles.label}>
          <div className={styles.style4}>{label}</div>
        </div>
      </div>
      <div className={styles.style3} />
    </button>
  );
}
