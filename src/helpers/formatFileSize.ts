/**
 * Formats file size in bytes to a human-readable string
 * @param fileSize - File size in bytes (can be string or number)
 * @returns Formatted file size string (e.g., "1.5 MB", "500 KB")
 */
export function formatFileSize(
  fileSize: string | number | null | undefined
): string {
  // Handle null, undefined, or invalid inputs
  if (fileSize === null || fileSize === undefined) return "Unknown";

  const sizeInBytes =
    typeof fileSize === "string" ? Number(fileSize) : fileSize;

  // Handle invalid numbers or zero
  if (Number.isNaN(sizeInBytes)) return "Unknown";
  if (sizeInBytes === 0) return "0 Bytes";

  // Calculate size with appropriate unit
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(sizeInBytes) / Math.log(k));

  // Format with 2 decimal places
  const formattedSize = parseFloat((sizeInBytes / k ** i).toFixed(2));

  return `${formattedSize} ${sizes[i]}`;
}
