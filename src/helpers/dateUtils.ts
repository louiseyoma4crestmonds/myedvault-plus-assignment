import { format } from "date-fns";

/**
 * Formats a date string to DD/MM/YYYY format with validation
 * @param dateString - The date string to format
 * @param fallbackText - Text to return if date is invalid or not provided (default: "No deadline")
 * @returns Formatted date string or fallback text
 */
export const formatToDisplayDate = (
  dateString?: string,
  fallbackText: string = "No deadline"
): string => {
  if (!dateString) return fallbackText;

  try {
    // Check if the date is in DD/MM/YYYY format
    if (dateString.includes("/")) {
      const [day, month, year] = dateString.split("/").map(Number);
      // Create date in local timezone
      const date = new Date(year, month - 1, day);
      // Validate the date (handles invalid dates like 31/02/2023)
      if (
        date.getDate() === day &&
        date.getMonth() === month - 1 &&
        date.getFullYear() === year
      ) {
        return format(date, "dd/MM/yyyy");
      }
    }

    // Fallback to standard Date parsing for other formats
    const date = new Date(dateString);
    return Number.isNaN(date.getTime())
      ? "Invalid date"
      : format(date, "dd/MM/yyyy");
  } catch {
    return "Invalid date";
  }
};

/**
 * Parses a DD/MM/YYYY formatted string to ensure it's properly formatted
 * @param dateString - The date string in DD/MM/YYYY format
 * @returns Properly formatted DD/MM/YYYY string or empty string if invalid
 */
export const formatInputDate = (dateString: string): string => {
  if (!dateString) return "";

  try {
    // Format as DD/MM/YYYY
    const [day, month, year] = dateString.split("/");
    return `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;
  } catch {
    return "";
  }
};

/**
 * Converts a date string to a DD/MM/YYYY formatted string
 * @param dateStr - The date string to convert
 * @returns DD/MM/YYYY formatted string or original string if invalid
 */
export const convertToDisplayFormat = (dateStr: string): string => {
  if (!dateStr) return "";

  try {
    const parsed = new Date(dateStr);
    if (Number.isNaN(parsed.getTime())) return dateStr;

    const day = parsed.getDate().toString().padStart(2, "0");
    const month = (parsed.getMonth() + 1).toString().padStart(2, "0");
    const year = parsed.getFullYear();
    return `${day}/${month}/${year}`;
  } catch {
    return dateStr;
  }
};

export const formatDateInputLive = (value: string): string => {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
};
