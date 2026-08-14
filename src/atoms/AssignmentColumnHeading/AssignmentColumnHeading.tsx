import Image from "next/image";
import { AssignmentColumnHeadingProps } from "./AssignmentColumnHeading.types";
import styles from "./AssignmentColumnHeading.module.css";

export default function AssignmentColumnHeading({
  title,
  iconSrc,
  onSortClick,
  mobileTitle,
  sortDirection,
  mobileJustifyEnd = false,
  align = "start",
}: AssignmentColumnHeadingProps): JSX.Element {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSortClick?.();
    }
  };

  const getJustifyClass = () => {
    if (align === "middle") return "justify-center";
    if (align === "end") return "justify-end";
    if (mobileJustifyEnd) return "justify-end sm:justify-start";
    return "justify-start";
  };

  return (
    <button
      className={`${styles.style1} ${getJustifyClass()}`}
      onClick={onSortClick}
      onKeyDown={handleKeyDown}
      data-cy={`sort-${title.toLowerCase()}`}
      aria-label={`Sort by ${title}`}
      type="button"
    >
      {/* Desktop Title */}
      <b className={`${styles.style2} hidden sm:inline`}>{title}</b>

      {/* Mobile Title */}
      <b className={`${styles.style2} inline sm:hidden`}>
        {mobileTitle || title}
      </b>

      {iconSrc && (
        <Image
          className={styles.style3}
          width={12}
          height={12}
          alt=""
          src={iconSrc}
        />
      )}
      {sortDirection && <span>{sortDirection === "asc"}</span>}
    </button>
  );
}
