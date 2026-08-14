import {
  connectWebSocket,
  disconnectWebSocket,
  getWebSocket,
} from "@/services/ws";

export const connect = (email: string, delayMs = 300): WebSocket | null => {
  setTimeout(() => {
    connectWebSocket(email);
  }, delayMs);
  return getWebSocket();
};

export const disconnect = (): void => {
  disconnectWebSocket();
};

export const getUsers = (): void => {
  const socket = getWebSocket();
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ action: "get_users" }));
  }
};

export const getChattedUsers = (): void => {
  const socket = getWebSocket();
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ action: "get_chatted_users" }));
  }
};

export const getMessages = (targetEmail: string): void => {
  const socket = getWebSocket();
  if (!socket) {
    return;
  }
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(
      JSON.stringify({ action: "get_messages", target_email: targetEmail })
    );
  } else {
    socket.addEventListener(
      "open",
      () => {
        socket.send(
          JSON.stringify({ action: "get_messages", target_email: targetEmail })
        );
      },
      { once: true }
    );
  }
};

export const sendMessage = (targetEmail: string, message: string): void => {
  const socket = getWebSocket();
  if (socket && socket.readyState === WebSocket.OPEN) {
    const payload = {
      action: "send_message",
      target_email: targetEmail,
      message,
    };
    socket.send(JSON.stringify(payload));
  }
};

export const pinProfile = (targetEmail: string): void => {
  const socket = getWebSocket();
  if (!socket) {
    return;
  }
  const payload = {
    action: "pin_profile",
    target_email: targetEmail,
  };
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  } else {
    socket.addEventListener(
      "open",
      () => {
        socket.send(JSON.stringify(payload));
      },
      { once: true }
    );
  }
};

export const markMessagesRead = (
  targetEmail: string,
  messageIds?: number[]
): void => {
  const socket = getWebSocket();
  if (!socket) {
    return;
  }
  const payload = {
    action: "mark_messages_read",
    target_email: targetEmail,
    message_ids: messageIds,
  };
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  } else {
    socket.addEventListener(
      "open",
      () => {
        socket.send(JSON.stringify(payload));
      },
      { once: true }
    );
  }
};

export const markMessagesUnread = (
  targetEmail: string,
  messageIds?: number[]
): void => {
  const socket = getWebSocket();
  if (!socket) {
    return;
  }
  const payload = {
    action: "mark_messages_unread",
    target_email: targetEmail,
    message_ids: messageIds,
  };
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  } else {
    socket.addEventListener(
      "open",
      () => {
        socket.send(JSON.stringify(payload));
      },
      { once: true }
    );
  }
};

export const unpinProfile = (targetEmail: string): void => {
  const socket = getWebSocket();
  if (!socket) {
    return;
  }
  const payload = {
    action: "unpin_profile",
    target_email: targetEmail,
  };
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  } else {
    socket.addEventListener(
      "open",
      () => {
        socket.send(JSON.stringify(payload));
      },
      { once: true }
    );
  }
};

export const getChatHistoryStatus = (): void => {
  const socket = getWebSocket();
  if (!socket) {
    return;
  }
  const payload = { action: "get_chat_history_status" };
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  } else {
    socket.addEventListener(
      "open",
      () => {
        socket.send(JSON.stringify(payload));
      },
      { once: true }
    );
  }
};

export const getUnreadMessageCount = (): void => {
  const socket = getWebSocket();
  if (!socket) {
    return;
  }
  const payload = { action: "get_unread_message_count" };
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  } else {
    socket.addEventListener(
      "open",
      () => {
        socket.send(JSON.stringify(payload));
      },
      { once: true }
    );
  }
};

export const getAllUserChats = (): void => {
  const socket = getWebSocket();
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ action: "get_all_user_chats" }));
  }
};

// NOTIFICATION WEBSOCKET ACTIONS
export const getNotifications = (): void => {
  const socket = getWebSocket();
  if (!socket) {
    return;
  }
  const payload = { action: "get_notifications" };
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  } else {
    socket.addEventListener(
      "open",
      () => {
        socket.send(JSON.stringify(payload));
      },
      { once: true }
    );
  }
};

export const markNotificationsRead = (notificationIds?: number[]): void => {
  const socket = getWebSocket();
  if (!socket) {
    return;
  }
  const payload = {
    action: "mark_notifications_read",
    notification_ids: notificationIds || [],
  };
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  } else {
    socket.addEventListener(
      "open",
      () => {
        socket.send(JSON.stringify(payload));
      },
      { once: true }
    );
  }
};
