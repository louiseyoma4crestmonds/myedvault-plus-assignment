import Image from "next/image";

import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import NewFileUploaded from "@/components/NewFileUploaded";
import { truncate } from "@/helpers/truncate";
import { useScreenSize } from "@/hooks/screenSize";
import { markSubmissionAsNew } from "@/services/apiCalls/assignment";
import { getFileIcon } from "../../helpers/fileIconUtils";
import styles from "./FileDetail.module.css";
import { FileDetailProps } from "./FileDetail.types";

export default function FileDetail({
  fileName = "User Flow Diagram",
  fileSize = "",
  fileType = "",
  fileUrl,
  submissionId,
  buttonIconSrc = "",
  buttonIconAlt = "",
  buttonIconWidth = 20,
  buttonIconHeight = 20,
  buttonLabel = "View",
  onButtonClick,
  secondaryButtonIconAlt,
  secondaryButtonLabel,
  secondaryButtonClassName,
  onSecondaryButtonClick,
  isNew,
  dataCy,
}: FileDetailProps): JSX.Element {
  const { isMobile } = useScreenSize();

  const handleDownloadClick = () => {
    if (onButtonClick) {
      onButtonClick();
      return;
    }
    if (!fileUrl) return;
    const raw = fileUrl.toString().trim().replace(/`/g, "");
    const base =
      (typeof process !== "undefined" &&
        (process.env.NEXT_PUBLIC_BASE_URL as string)) ||
      (typeof window !== "undefined" ? window.location.origin : "");
    const fullUrl =
      raw.startsWith("http") || raw.startsWith("https")
        ? raw
        : raw.startsWith("/")
          ? `${base}${raw}`
          : `${base}/${raw}`;
    const nameLower = (fileName || "").toLowerCase();
    const extFromName = nameLower.includes(".")
      ? nameLower.split(".").pop() || ""
      : "";
    const urlNoQuery = fullUrl.split("?")[0].split("#")[0];
    const extFromUrl = urlNoQuery.includes(".")
      ? urlNoQuery.split(".").pop()?.toLowerCase() || ""
      : "";
    const typeLower = (fileType || "").toLowerCase();
    const extFromType = typeLower.includes("/")
      ? typeLower.split("/").pop() || typeLower
      : typeLower;
    const ext = extFromName || extFromUrl || extFromType || "";
    const officeExts = ["doc", "docx", "xls", "xlsx", "ppt", "pptx"];
    const imageExts = ["jpg", "jpeg", "png", "webp", "gif", "svg"];
    const textExts = ["txt", "csv"];
    if (ext === "pdf") {
      window.open(encodeURI(fullUrl), "_blank", "noopener,noreferrer");
      return;
    }
    if (officeExts.includes(ext)) {
      const officeUrl = `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(fullUrl)}`;
      window.open(officeUrl, "_blank", "noopener,noreferrer");
      return;
    }
    if (imageExts.includes(ext) || textExts.includes(ext)) {
      try {
        fetch(fullUrl)
          .then((res) => res.blob())
          .then((blob) => {
            const objUrl = URL.createObjectURL(blob);
            const w = window.open("", "_blank");
            if (!w) {
              window.open(encodeURI(fullUrl), "_blank", "noopener,noreferrer");
              return;
            }
            if (imageExts.includes(ext)) {
              w.document.write(
                `<html><head><title>${fileName || "Preview"}</title></head><body style="margin:0;background:#fff"><img src="${objUrl}" style="max-width:100%;height:auto;display:block;margin:0 auto"/></body></html>`
              );
            } else {
              const reader = new FileReader();
              reader.onload = () => {
                const text = reader.result as string;
                w.document.write(
                  `<html><head><title>${fileName || "Preview"}</title></head><body style="margin:16px;background:#fff"><pre style="white-space:pre-wrap;word-wrap:break-word;font-family:monospace">${text.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</pre></body></html>`
                );
              };
              reader.readAsText(blob);
            }
          })
          .catch(() => {
            window.open(encodeURI(fullUrl), "_blank", "noopener,noreferrer");
          });
        return;
      } catch {
        window.open(encodeURI(fullUrl), "_blank", "noopener,noreferrer");
        return;
      }
    }
    window.open(encodeURI(fullUrl), "_blank", "noopener,noreferrer");

    const token =
      typeof window !== "undefined"
        ? sessionStorage.getItem("token") || localStorage.getItem("token")
        : null;
    if (submissionId && token) {
      markSubmissionAsNew(submissionId, token)
        .then(() => {
          document.dispatchEvent(new CustomEvent("refresh-submission-info"));
        })
        .catch(() => undefined);
    }
  };

  return (
    <div className={styles.cardWrapper}>
      <div className={styles.fileInfoWrapper}>
        <div className={styles.iconContainer}>
          <div className={styles.iconBackground} />
          <div className={styles.iconInner}>
            <Image
              className="object-cover"
              src={getFileIcon(fileType, fileName)}
              alt={`${fileType || "File"} Icon`}
              width={32}
              height={32}
              priority
            />
          </div>
          {isNew && (
            <div className={styles.newBadgeContainer}>
              <NewFileUploaded />
            </div>
          )}
        </div>

        <div className={styles.fileDetails}>
          {fileType.toUpperCase() === "URL" ? (
            <div className={styles.fileName}>
              {truncate(fileName, isMobile ? 30 : 40)}
            </div>
          ) : (
            <>
              <div className={styles.fileName}>
                {truncate(fileName, isMobile ? 30 : 40)}
              </div>
              <div className={styles.fileSize}>{fileSize}</div>
            </>
          )}
        </div>
      </div>

      {/* Download Button */}
      <div
        className={styles.downloadWrapper}
        style={{ display: "flex", gap: "12px" }}
      >
        <ButtonWithoutFillColor
          dataCy={
            dataCy ||
            (fileType.toUpperCase() === "URL"
              ? "open-link-button"
              : "download-button")
          }
          imageAlt={
            fileType.toUpperCase() === "URL" ? "Open Link" : buttonIconAlt
          }
          imageSrc={
            fileType.toUpperCase() === "URL"
              ? "/icons/openlinkicon.svg"
              : buttonIconSrc
          }
          iconPosition={fileType.toUpperCase() === "URL" ? "right" : "left"}
          imageHeight={buttonIconHeight}
          imageWidth={buttonIconWidth}
          className={styles.downloadButton}
          label={fileType.toUpperCase() === "URL" ? "Open Link" : buttonLabel}
          onClick={
            fileType.toUpperCase() === "URL"
              ? async () => {
                  if (onButtonClick) {
                    onButtonClick();
                  } else {
                    const source = (fileUrl || fileName || "").toString();
                    const sanitized = source
                      .trim()
                      .replace(/^`+|`+$/g, "")
                      .replace(/^'+|'+$/g, "")
                      .replace(/^"+|"+$/g, "");
                    if (sanitized) {
                      const formattedUrl = sanitized.startsWith("http")
                        ? sanitized
                        : `https://${sanitized}`;
                      window.open(
                        encodeURI(formattedUrl),
                        "_blank",
                        "noopener,noreferrer"
                      );
                    }
                  }
                  const token =
                    typeof window !== "undefined"
                      ? sessionStorage.getItem("token") ||
                        localStorage.getItem("token")
                      : null;
                  if (submissionId && token) {
                    markSubmissionAsNew(submissionId, token)
                      .then(() => {
                        document.dispatchEvent(
                          new CustomEvent("refresh-submission-info")
                        );
                      })
                      .catch(() => undefined);
                  }
                }
              : handleDownloadClick
          }
        />
        {secondaryButtonLabel && onSecondaryButtonClick && (
          <div className="flex items-center">
            {/* Mobile: Icon only */}
            <div className="sm:hidden">
              <ButtonWithoutFillColor
                dataCy="secondary-button-mobile"
                imageAlt={secondaryButtonIconAlt || "View"}
                imageSrc="/icons/mobile-download.svg"
                iconPosition="left"
                imageHeight={16}
                imageWidth={16}
                className={`!p-2 !w-8 !justify-center ${secondaryButtonClassName || ""} border border-orange-600 text-orange-600 hover:bg-orange-50`}
                label=""
                onClick={onSecondaryButtonClick}
              />
            </div>

            {/* Desktop: Icon + Text */}
            <div className="hidden sm:block">
              <ButtonWithoutFillColor
                dataCy="secondary-button-desktop"
                imageAlt={secondaryButtonIconAlt || "View"}
                imageSrc="/icons/mobile-download.svg"
                iconPosition="left"
                imageHeight={16}
                imageWidth={16}
                className={`${secondaryButtonClassName || ""} border border-orange-600 text-orange-600`}
                label={secondaryButtonLabel}
                onClick={onSecondaryButtonClick}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
