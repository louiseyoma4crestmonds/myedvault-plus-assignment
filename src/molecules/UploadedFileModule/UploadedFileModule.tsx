import Image from "next/image";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import getTrimmedFilename from "src/helpers/getTrimmedFilename";
import { getFileIcon } from "@/helpers/fileIconUtils";
import { formatFileSize } from "@/helpers/formatFileSize";
import styles from "./UploadedFileModule.module.css";
import { UploadedFilePreviewProps } from "./UploadedFileModule.types";

export default function UploadedFileModule({
  uploadedFile,
  onReupload,
  onRemove,
}: UploadedFilePreviewProps) {
  const { type, name, size } = uploadedFile;

  // Use the shared getFileIcon utility for consistent file icon handling
  const iconPath = getFileIcon(type, name);

  return (
    <div className={styles.style35}>
      <div className={styles.style36}>
        <div className={styles.style37}>
          <div className="flex flex-row gap-4">
            <div className={styles.style38}>
              <div className={styles.style39} />
              <Image
                src={iconPath}
                width={48}
                height={48}
                alt="File Icon"
                priority
              />
            </div>

            <div className={styles.style40}>
              <div className={styles.style41}>
                <b className={styles.style42} title={name}>
                  {getTrimmedFilename(name)}
                </b>
                <div className={styles.style43}>
                  <div className={styles.style44}>{formatFileSize(size)}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden sm:flex flex-row gap-4">
            <div
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.preventDefault();
                onReupload();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onReupload();
                }
              }}
              className={styles.style45}
              aria-label="Re-upload file"
            >
              <ButtonWithoutFillColor
                imageSrc="/icons/reupload.svg"
                imageAlt="Re-upload Icon"
                label="Re-upload"
                className={styles.style46}
              />
            </div>

            <div className={styles.style47}>
              <ButtonWithoutFillColor
                imageSrc="/icons/minus-cirlce.svg"
                imageAlt="Remove Icon"
                label="Remove"
                className={styles.style48}
                onClick={(e) => {
                  e.preventDefault();
                  onRemove();
                }}
              />
            </div>
          </div>
        </div>

        <div className="w-full flex sm:hidden flex-row gap-2 justify-between items-center">
          <div className={styles.style47}>
            <ButtonWithoutFillColor
              imageSrc="/icons/minus-cirlce.svg"
              imageAlt="Remove Icon"
              label="Remove"
              className={styles.style48}
              onClick={(e) => {
                e.preventDefault();
                onRemove();
              }}
            />
          </div>

          <div className={styles.style45}>
            <ButtonWithoutFillColor
              imageSrc="/icons/reupload.svg"
              imageAlt="Re-upload Icon"
              label="Re-upload"
              className={styles.style46}
              onClick={(e) => {
                e.preventDefault();
                onReupload();
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
