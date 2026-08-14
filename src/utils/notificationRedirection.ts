export const getNotificationRedirectPath = (
  application: string,
  instanceId: number | string,
  topic?: string
): string | null => {
  const appId = String(instanceId);

  if (application === "Assignment") {
    // Check topic for specific routing
    if (topic === "Submission Updated") {
      return `/assignment/trainer/specific-submission/${appId}`;
    }
    return `/assignment/trainer/assignment-detail/${appId}`;
  }

  if (application === "Chat" || application === "chat") {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const basePath = isMobile ? "/chats/chat-mobile" : "/chats/chat";

    const lowerTopic = topic?.toLowerCase();

    if (lowerTopic === "unread messages") {
      return basePath;
    }

    if (lowerTopic === "new message" && instanceId) {
      return `${basePath}?userId=${instanceId}`;
    }

    return basePath;
  }

  const routes: Record<string, string> = {
    // Add more general application mappings here
  };

  return routes[application] || null;
};
