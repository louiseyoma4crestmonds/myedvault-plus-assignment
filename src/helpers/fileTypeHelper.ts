interface FileType {
  value: string;
  label: string;
  icon: string;
  mimeType?: string;
  extensions?: string[];
}

/**
 * Default file types with their corresponding icons and metadata
 */
const DEFAULT_FILE_TYPES: FileType[] = [
  {
    value: "all",
    label: "All",
    icon: "/icons/file-all.svg",
    extensions: [],
  },
  {
    value: "pdf",
    label: "PDF",
    icon: "/icons/file-pdf.svg",
    mimeType: "application/pdf",
    extensions: ["pdf"],
  },
  {
    value: "doc",
    label: "Word",
    icon: "/icons/file-doc.svg",
    mimeType:
      "application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    extensions: ["doc", "docx"],
  },
  {
    value: "txt",
    label: "Text",
    icon: "/icons/file-txt.svg",
    mimeType: "text/plain",
    extensions: ["txt"],
  },
  {
    value: "image",
    label: "Image",
    icon: "/icons/file-image.svg",
    mimeType: "image/jpeg,image/png,image/gif,image/webp",
    extensions: ["jpg", "jpeg", "png", "gif", "webp"],
  },
  {
    value: "pptx",
    label: "PowerPoint",
    icon: "/icons/file-ppt.svg",
    mimeType:
      "application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation",
    extensions: ["ppt", "pptx"],
  },
  {
    value: "xls",
    label: "Excel",
    icon: "/icons/file-excel.svg",
    mimeType:
      "application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    extensions: ["xls", "xlsx", "csv"],
  },
];

/**
 * Get all available file types
 */
export const getFileTypes = (): FileType[] => [...DEFAULT_FILE_TYPES];

/**
 * Get file type by extension
 * @param extension - File extension (without dot)
 */
export const getFileTypeByExtension = (
  extension: string
): FileType | undefined => {
  if (!extension) return undefined;
  const ext = extension.toLowerCase();
  return (
    DEFAULT_FILE_TYPES.find((type) => type.extensions?.includes(ext)) || {
      value: ext,
      label: ext.toUpperCase(),
      icon: "/icons/file-unknown.svg",
    }
  );
};

/**
 * Get file type by MIME type
 * @param mimeType - MIME type string
 */
export const getFileTypeByMimeType = (
  mimeType: string
): FileType | undefined => {
  if (!mimeType) return undefined;
  return (
    DEFAULT_FILE_TYPES.find((type) =>
      type.mimeType?.split(",").some((mt) => mimeType.includes(mt.trim()))
    ) || {
      value: mimeType.split("/")[1] || "unknown",
      label: mimeType.split("/")[1]?.toUpperCase() || "Unknown",
      icon: "/icons/file-unknown.svg",
    }
  );
};

/**
 * Get file type by value
 * @param value - File type value
 */
export const getFileTypeByValue = (value: string): FileType | undefined => {
  if (!value) return undefined;
  return (
    DEFAULT_FILE_TYPES.find(
      (type) => type.value.toLowerCase() === value.toLowerCase()
    ) || {
      value: value,
      label: value.charAt(0).toUpperCase() + value.slice(1),
      icon: "/icons/file-unknown.svg",
    }
  );
};
