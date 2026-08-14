import Image from "next/image";
import { ChatHeaderProps } from "./ChatHeader.types";
import styles from "./ChatHeader.module.css";

export default function ChatHeader({
  title,
  className,
  titleClassName,
  showBackIcon = false,
  onBackClick,
  showCloseIcon = false,
  onCloseClick,
  closeIconClassName,
  closeIconSrc,
  closeIconWidth,
  closeIconHeight,
}: ChatHeaderProps): JSX.Element {
  return (
    <div className={className ?? styles.container}>
      <div className={styles.style2}>
        {showBackIcon && (
          <button type="button" onClick={onBackClick}>
            <Image
              src="/icons/arrow-left.svg"
              alt="chat"
              className={styles.backIcon}
              width={20}
              height={20}
            />
          </button>
        )}
        <div
          className={
            titleClassName ??
            `${styles.title} ${showBackIcon ? styles.titleWithBack : ""} ${styles.titleMobileBold}`
          }
        >
          {title}
        </div>
      </div>
      {showCloseIcon && (
        <button
          type="button"
          className={styles.closeContainer}
          onClick={onCloseClick}
        >
          <Image
            src={closeIconSrc ?? "/icons/close.svg"}
            alt="close"
            width={closeIconWidth ?? 15}
            height={closeIconHeight ?? 15}
            className={closeIconClassName}
          />
        </button>
      )}
    </div>
  );
}
