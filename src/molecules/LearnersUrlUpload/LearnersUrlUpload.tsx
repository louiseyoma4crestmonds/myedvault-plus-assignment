import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import { KeyboardEvent } from "react";
import styles from "./LearnersUrlUpload.module.css";

interface UrlUploadProps {
  url: string;
  setUrl: (url: string) => void;
  onSubmit: () => void;
}

export default function LearnerUrlUpload({
  url,
  setUrl,
  onSubmit,
}: UrlUploadProps) {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" && url.trim()) {
      onSubmit();
    }
  };

  const isUrlValid = url.trim().length > 0;

  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        <div className={styles.style3}>
          <div className={styles.style4}>
            <div className={styles.style5}>URL</div>
            <input
              type="url"
              data-cy="submission-url-input"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter submission URL"
              className={styles.style6}
            />
          </div>
        </div>
        <div className={styles.style7} />
        <div className={styles.style8}>
          <div
            className={`transition-opacity ${isUrlValid ? "opacity-100" : "opacity-50 pointer-events-none"}`}
          >
            <ButtonWithoutFillColor
              dataCy="submit-url-button"
              onClick={onSubmit}
              disabled={!isUrlValid}
              className={styles.style9}
              label="Continue"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
