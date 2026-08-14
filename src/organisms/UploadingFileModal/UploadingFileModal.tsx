import { useEffect, useRef, useState } from "react";
import { truncate } from "@/helpers/truncate";
import { useScreenSize } from "@/hooks/screenSize";
import styles from "./UploadingFileModal.module.css";
import { UploadingFileModalProps } from "./UploadingFileModal.types";

export default function UploadingFileModal({
  onComplete,
  fileName,
  complete = false,
}: UploadingFileModalProps): JSX.Element {
  const [progress, setProgress] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(12); // in seconds
  const completedRef = useRef(false);
  const { isMobile } = useScreenSize();

  // Simulate file upload progress up to 95%
  useEffect(() => {
    const uploadInterval = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + 1, 95);
        return next;
      });
    }, 150); // Smooth updates

    return () => clearInterval(uploadInterval);
  }, []);

  // When parent signals completion, finish to 100% and then call onComplete once
  useEffect(() => {
    if (complete && !completedRef.current) {
      completedRef.current = true;
      setProgress(100);
      const t = setTimeout(() => onComplete?.(), 300);
      return () => clearTimeout(t);
    }
  }, [complete, onComplete]);

  // Update time remaining counter
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Calculate width based on progress percentage
  const progressWidth = `${progress}%`;
  const displayName = truncate(fileName || "", isMobile ? 15 : 20);

  return (
    <div className={styles.modalContainer}>
      <div className={styles.contentWrapper}>
        <div className={styles.headerSection}>
          <div className={styles.uploadTitle}>
            Uploading &quot;{displayName}&quot;...
          </div>
          <div className={styles.progressBarContainer}>
            <div className={styles.progressBarBackground} />
            <div
              className={styles.progressBarFill}
              style={{ width: progressWidth }}
            />
          </div>
          <div className={styles.statusSection}>
            <div className={styles.progressText}>{progress}%</div>
            <div className={styles.separator} />
            <div className={styles.timeText}>
              {timeRemaining} seconds remaining
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
