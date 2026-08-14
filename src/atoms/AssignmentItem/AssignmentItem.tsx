import { useRouter } from "next/router";
import Image from "next/image";
import { useScreenSize } from "@/hooks/screenSize";
import { AssignmentItemProps } from "./AssignmentItem.types";
import styles from "./AssignmentItem.module.css";

export default function AssignmentItem({
  label,
  hoverable = true,
  href,
  align = "start",
  mobileAlign,
  dataCy,
  className = "",
  padding = "p-4",
  iconSrc,
  mobileActive = false,
}: AssignmentItemProps): JSX.Element {
  const router = useRouter();
  const { isMobile } = useScreenSize();

  const handleClick = () => {
    if (href) router.push(href);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick();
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
    <div
      className={`${styles.style1} ${className}`.trim()}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      data-cy={dataCy}
    >
      <div
        className={`${styles.style2} ${getAlignmentClasses()} ${padding} ${
          mobileActive && isMobile ? styles.mobileActive : ""
        }`.trim()}
      >
        <div
          className={`${styles.label} ${
            hoverable ? styles.hoverable : ""
          } flex items-center gap-2`}
        >
          {iconSrc && (
            <Image
              src={iconSrc}
              alt="icon"
              width={20}
              height={20}
              className="w-5 h-5"
            />
          )}
          {label}
        </div>
      </div>
      <div className={styles.style3} />
    </div>
  );
}
