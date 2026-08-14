import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import Image from "next/image";
import { LeaveModalProps } from "./LeaveAssignmentToCourseManagerConfirmation.types";
import styles from "./LeaveAssignmentToCourseManagerConfirmation.module.css";

export default function LeaveAssignmentToCourseManagerConfirmation({
  onClose,
  heading,
  description,
  iconSrc,
  closeIconSrc,
  cancelButton,
  confirmButton,
}: LeaveModalProps): JSX.Element {
  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        <div
          className={styles.style3}
          role="presentation"
          tabIndex={-1}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close icon */}
          <div
            className={styles.style4}
            role="button"
            tabIndex={0}
            onClick={onClose}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onClose();
            }}
          >
            <Image width={24} height={24} alt="Close Icon" src={closeIconSrc} />
          </div>

          <div className={styles.style5}>
            <div className={styles.style6}>
              <div className={styles.style7}>
                <Image
                  className={styles.style8}
                  width={96}
                  height={96}
                  alt="Info Icon"
                  src={iconSrc}
                />

                <div className={styles.style9}>
                  <b className={styles.style10}>
                    {heading.map((line) => (
                      <p key={line} className={styles.style11}>
                        {line}
                      </p>
                    ))}
                  </b>

                  <div className={styles.style12}>
                    {description.map((line) => (
                      <p key={line} className={styles.style11}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.style13}>
                <div className={styles.style14} data-cy="cancle">
                  <ButtonWithoutFillColor
                    label={cancelButton.label}
                    onClick={cancelButton.onClick || onClose}
                  />
                </div>

                <div className={styles.style15} data-cy="go-to-course-manager">
                  <ButtonWithoutFillColor
                    href={confirmButton.href}
                    label={confirmButton.label}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
