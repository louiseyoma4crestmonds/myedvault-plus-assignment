import Image from "next/image";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import styles from "./UploadFile.module.css";
import { FileUploadPlaceholderProps } from "./UploadFile.types";

export default function FileUpload({
  title,
  uploadIconSrc,
  uploadIconAlt,
  instruction,
  supportedFormats,
  maxFileSize,
  browseButtonLabel,
  onBrowseClick,
}: FileUploadPlaceholderProps) {
  return (
    <div className={styles.style29}>
      <div className={styles.style30}>{title}</div>
      <div className={styles.style31}>
        <div className={styles.style32}>
          <Image
            src={uploadIconSrc}
            width={40}
            height={40}
            alt={uploadIconAlt}
          />
          <div className="leading-snug">
            <b>{instruction.split(" or ")[0]}</b> or{" "}
            {instruction.split(" or ")[1]}
          </div>
          <div className="text-xs text-gray-600">
            {supportedFormats} <b className={styles.style33}>{maxFileSize}</b>
          </div>
        </div>

        <div
          role="button"
          tabIndex={0}
          onClick={onBrowseClick}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              onBrowseClick?.();
            }
          }}
        >
          <ButtonWithoutFillColor
            imageSrc="/icons/white-search-normal.svg"
            imageAlt="Search Icon"
            label={browseButtonLabel}
            className={styles.style34}
          />
        </div>
      </div>
    </div>
  );
}
