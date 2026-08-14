/**
 * Maps a notification category (application) and optional topic
 * to the appropriate icon path.
 */
export const getNotificationIcon = (
  category?: string,
  topic?: string
): string => {
  if (category === "Assignment") {
    if (topic === "Submission Updated") {
      return "/icons/assignmentnotificationicon.svg";
    }
    return "/icons/assignmentnotificationicon.svg";
  }

  if (category === "Chat" || category === "chat") {
    if (topic?.toLowerCase() === "unread messages") {
      return "/icons/all-unread-message-icon.svg";
    }
    return "/icons/chat-notification-icon.svg";
  }

  // Default fallback
  return "/icons/notification-bing.svg";
};
