/**
 * Status styling helper functions for assignment submission statuses
 */

export interface StatusColors {
  text: string;
  background: string;
  combined: string; // Tailwind classes for both text and background
}

/**
 * Get status colors for text and background based on status name
 * @param status - The status name (case-insensitive)
 * @returns Object containing text color, background color, and combined classes
 */
export const getStatusColors = (status: string): StatusColors => {
  switch (status?.toLowerCase()) {
    case "pending review":
    case "pending":
      return {
        text: "text-gray-800",
        background: "bg-gray-100",
        combined: "bg-gray-100 text-gray-800",
      };
    case "feedback provided":
    case "feedback":
      return {
        text: "text-red-600",
        background: "bg-red-50",
        combined: "bg-red-50 text-red-600",
      };
    case "approved":
      return {
        text: "text-green-600",
        background: "bg-green-100",
        combined: "bg-green-100 text-green-600",
      };
    case "rejected":
      return {
        text: "text-red-600",
        background: "bg-red-100",
        combined: "bg-red-100 text-red-600",
      };
    default:
      return {
        text: "text-gray-800",
        background: "bg-gray-100",
        combined: "bg-gray-100 text-gray-800",
      };
  }
};

/**
 * Get combined Tailwind classes for status styling (backward compatibility)
 * @param status - The status name (case-insensitive)
 * @returns Combined Tailwind classes string
 */
export const getStatusColor = (status: string): string =>
  getStatusColors(status).combined;

/**
 * Get only the text color class for a status
 * @param status - The status name (case-insensitive)
 * @returns Text color Tailwind class
 */
export const getStatusTextColor = (status: string): string =>
  getStatusColors(status).text;

/**
 * Get only the background color class for a status
 * @param status - The status name (case-insensitive)
 * @returns Background color Tailwind class
 */
export const getStatusBackgroundColor = (status: string): string =>
  getStatusColors(status).background;
