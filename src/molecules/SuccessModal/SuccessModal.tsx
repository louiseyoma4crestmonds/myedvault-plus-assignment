import { SuccessModalProps } from "./SuccessModal.types";
import styles from "./SuccessModal.module.css";

export default function SuccessModal({
  onClose,
  icon,
  message,
}: SuccessModalProps): JSX.Element {
  return (
    <div
      className={styles.style1}
      role="button"
      tabIndex={0}
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClose();
      }}
    >
      <div
        className={styles.style2}
        role="presentation"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.style3}>
          {icon}
          <div className="text-center text-[26px] text-black font-medium">
            {message}
          </div>
        </div>
      </div>
    </div>
  );
}
