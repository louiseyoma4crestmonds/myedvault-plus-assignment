import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import Image from "next/image";
import { formatToDisplayDate } from "@/helpers/dateUtils";
import { getFileIcon } from "@/helpers/fileIconUtils";
import { formatFileSize } from "@/helpers/formatFileSize";
import { truncate } from "@/helpers/truncate";
import { useScreenSize } from "@/hooks/screenSize";
import { AssignmentDetailsProps } from "./AssignmentDetails.types";
import styles from "./AssignmentDetails.module.css";

export default function AssignmentDetails({
  assignment,
}: AssignmentDetailsProps): JSX.Element {
  const { isMobile } = useScreenSize();
  const handleDownloadFile = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!assignment?.upload_file?.url) return;

    const raw = assignment.upload_file.url.toString().trim().replace(/`/g, "");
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
    const nameLower = (
      assignment.upload_file.file_name ||
      assignment.upload_file.name ||
      ""
    ).toLowerCase();
    const extFromName = nameLower.includes(".")
      ? nameLower.split(".").pop() || ""
      : "";
    const typeLower = (
      assignment.upload_file.mime_type ||
      assignment.upload_file.type ||
      ""
    ).toLowerCase();
    const extFromType = typeLower.includes("/")
      ? typeLower.split("/").pop() || typeLower
      : typeLower;
    const urlNoQuery = fullUrl.split("?")[0].split("#")[0];
    const extFromUrl = urlNoQuery.includes(".")
      ? urlNoQuery.split(".").pop()?.toLowerCase() || ""
      : "";
    const ext = extFromName || extFromType || extFromUrl || "";
    const officeExts = ["doc", "docx", "xls", "xlsx", "ppt", "pptx"];
    if (ext === "pdf") {
      window.open(encodeURI(fullUrl), "_blank", "noopener,noreferrer");
      return;
    }
    if (officeExts.includes(ext)) {
      const officeUrl = `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(fullUrl)}`;
      window.open(officeUrl, "_blank", "noopener,noreferrer");
      return;
    }
    window.open(encodeURI(fullUrl), "_blank", "noopener,noreferrer");
  };

  // Extract course name (remove ID if present in format "name|id")
  const courseName = assignment?.course?.split("|")[0] ?? "Unknown Course";

  // Add safety check for assignment data
  if (!assignment) {
    return <div>No assignment data available</div>;
  }

  // Get file name from upload_file object
  const getFileName = () => {
    if (!assignment.upload_file) return "Assignment File";
    return (
      assignment.upload_file.file_name ||
      assignment.upload_file.name ||
      "Assignment File"
    );
  };

  // Get the file size display
  const getFileSizeDisplay = () => {
    if (!assignment.upload_file) return "Size not available";
    // Always use formatFileSize for consistency across the app
    if (assignment.upload_file.file_size)
      return formatFileSize(assignment.upload_file.file_size);
    // Fallback to size_display only if file_size is not available
    if (assignment.upload_file.size_display)
      return assignment.upload_file.size_display;
    return "Size not available";
  };

  const fileName = getFileName();
  const fileSizeDisplay = getFileSizeDisplay();

  // Format deadline date as DD/MM/YYYY using the standardized utility
  const formattedDeadline = formatToDisplayDate(
    assignment.deadline_date,
    "No deadline set"
  );

  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        <div className={styles.style3}>
          <div className={styles.style4}>
            <div className={styles.style5}>Assignment:</div>
            <div className={styles.style6}>{assignment.title}</div>
          </div>
          <div className={styles.style4}>
            <div className={styles.style5}>Course:</div>
            <div className={styles.style6}>{courseName}</div>
          </div>
          <div className={styles.style4}>
            <div className={styles.style5}>Submission Due Date:</div>
            <div className={styles.style6}>{formattedDeadline}</div>
          </div>
        </div>

        <div className={styles.style7}>
          <div className={styles.style8}>
            <div className={styles.descriptionstyle5}>Description:</div>
            <div className={styles.descriptionText}>
              {assignment.description}
            </div>
          </div>

          {assignment.upload_file ? (
            <div className={styles.style9}>
              <div className="flex flex-row items-center gap-4 flex-1">
                <div className={styles.style10}>
                  <div className={styles.style11}>
                    <Image
                      width={40}
                      height={40}
                      alt={
                        assignment.upload_file.type
                          ? `${assignment.upload_file.type} icon`
                          : "File icon"
                      }
                      src={getFileIcon(
                        assignment.upload_file.file_extension ||
                          assignment.upload_file.type,
                        assignment.upload_file.file_extension ||
                          assignment.upload_file.file_name?.split(".").pop()
                      )}
                    />
                  </div>
                </div>
                <div className={styles.style12}>
                  <div className={styles.style13}>
                    {/* Desktop - show full name */}
                    <div className="hidden sm:block">
                      <AssignmentPageTitle
                        title={truncate(fileName, isMobile ? 40 : 95)}
                        className={styles.style15}
                      />
                      <div className="text-xs text-gray-500">
                        {fileSizeDisplay}
                      </div>
                    </div>

                    {/* Mobile - show truncated name */}
                    <div className="block sm:hidden">
                      <AssignmentPageTitle
                        title={truncate(fileName || "No file", 25)}
                        className={styles.style15}
                      />
                      <div className="text-xs text-gray-500">
                        {fileSizeDisplay}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <ButtonWithoutFillColor
                dataCy="download-file"
                label="View"
                className={`${styles.style16} md:ml-auto mt-2 md:mt-0`}
                onClick={(e) =>
                  handleDownloadFile(e as unknown as React.MouseEvent)
                }
              />
            </div>
          ) : (
            <div className={styles.emptyFile} />
          )}
        </div>
      </div>
    </div>
  );
}
