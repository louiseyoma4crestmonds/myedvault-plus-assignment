/**
 * Shared utility for determining file icons based on file type and name
 * Used by both trainer and learner components for consistent file icon display
 */

// Supported file type configurations
export const SUPPORTED_FILE_TYPES = [
  { value: "pdf", label: "PDF", extensions: ["pdf"] },
  { value: "doc", label: "Word", extensions: ["doc", "docx"] },
  { value: "url", label: "URL", extensions: ["txt"] },
  { value: "jpg", label: "Image", extensions: ["jpg", "jpeg", "png", "webp"] },
  { value: "ppt", label: "PowerPoint", extensions: ["ppt", "pptx"] },
  { value: "xls", label: "Excel", extensions: ["xls", "xlsx", "csv"] },
];

// Get all unique extensions from supported file types
export const ALL_EXTENSIONS = Array.from(
  new Set(SUPPORTED_FILE_TYPES.flatMap((type) => type.extensions))
);

/**
 * Get the icon path for a file based on its type or name
 * @param fileType - The MIME type of the file
 * @param fileName - The name of the file (used to extract extension)
 * @returns Path to the appropriate icon
 */
export const getFileIcon = (fileType?: string, fileName?: string): string => {
  if (!fileType && !fileName) return "/icons/fileicon.svg";

  const type = fileType?.toLowerCase() || "";
  const name = fileName?.toLowerCase() || "";

  // PDF files
  if (type.includes("pdf") || type === "pdf" || name.endsWith(".pdf")) {
    return "/icons/pdficon.svg";
  }

  // JPEG/JPG files
  if (
    type.includes("jpeg") ||
    type === "jpeg" ||
    type === "jpg" ||
    name.endsWith(".jpeg") ||
    name.endsWith(".jpg")
  ) {
    return "/icons/jpeg.svg";
  }

  // WEBP files
  if (type.includes("webp") || type === "webp" || name.endsWith(".webp")) {
    return "/icons/webp.png";
  }

  // PNG files
  if (type.includes("png") || type === "png" || name.endsWith(".png")) {
    return "/icons/pngg.png";
  }

  // Generic image files
  if (type.includes("image")) {
    return "/icons/imageicon.svg";
  }

  // Word documents
  if (
    type.includes("word") ||
    type === "doc" ||
    type === "docx" ||
    name.endsWith(".docx") ||
    name.endsWith(".doc")
  ) {
    return "/icons/word-doc.svg";
  }

  // Excel spreadsheets
  if (
    type.includes("excel") ||
    type.includes("sheet") ||
    type === "xls" ||
    type === "xlsx" ||
    type === "csv" ||
    [".xlsx", ".xls", ".csv"].some((ext) => name.endsWith(ext))
  ) {
    return "/icons/excel-document-svgrepo-com-1.svg";
  }

  // PowerPoint presentations
  if (
    type.includes("powerpoint") ||
    type.includes("presentation") ||
    type === "ppt" ||
    type === "pptx" ||
    [".ppt", ".pptx"].some((ext) => name.endsWith(ext))
  ) {
    return "/icons/ppt-file.svg";
  }

  // URL type
  if (type === "url") {
    return "/icons/fileurl.svg";
  }

  return "/icons/fileicon.svg";
};
