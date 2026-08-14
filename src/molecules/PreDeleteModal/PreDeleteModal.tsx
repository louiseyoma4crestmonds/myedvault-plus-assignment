import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import Image from "next/image";
import { useRef, useEffect } from "react";
import styles from "./PreDeleteModal.module.css";

export default function PreDeleteModal({
  onClose,
  onDeleteConfirmed,
}: {
  onClose: () => void;
  onDeleteConfirmed: () => void;
}): JSX.Element {
  const modalRef = useRef<HTMLDivElement>(null);
  const trashIconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (trashIconRef.current) {
      trashIconRef.current.classList.add(styles.animateShake);
      const timer = setTimeout(() => {
        if (trashIconRef.current) {
          trashIconRef.current.classList.remove(styles.animateShake);
        }
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [onClose]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  return (
    <div className={styles.style1}>
      <div ref={modalRef} className={styles.style2}>
        <div className={styles.style3}>
          {/* X Icon */}
          <div
            className={styles.style4}
            onClick={onClose}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                onClose();
              }
            }}
          >
            <Image width={24} height={24} alt="Close" src="/icons/x.svg" />
          </div>

          {/* Modal Content */}
          <div className={styles.style5}>
            <div className={styles.style6}>
              <div className={styles.style7}>
                <div ref={trashIconRef} className={styles.style8}>
                  <Image
                    width={94}
                    height={94}
                    alt="Trash icon"
                    src="/icons/asstrash.svg"
                  />
                </div>
                <div className={styles.style9}>
                  <b className={styles.style10}>
                    <p className="m-0">Are you sure you want to</p>
                    <p className="m-0">delete this assignment?</p>
                  </b>
                  <div className={styles.style11}>
                    All of the content related to this assignment will also be
                    deleted and it cannot be undone.
                  </div>
                </div>
              </div>

              <div className={styles.style12}>
                <ButtonWithoutFillColor
                  dataCy="cancel-button"
                  label="No, Cancel"
                  className={styles.style13}
                  onClick={onClose}
                />

                <ButtonWithoutFillColor
                  dataCy="delete"
                  label="Yes, Delete"
                  onClick={onDeleteConfirmed}
                  className={styles.style14}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
