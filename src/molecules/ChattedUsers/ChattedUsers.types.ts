export type ChatUser = {
  id: number;
  name: string;
  role: string;
  message: string;
  avatar: string;
  time: string;
  status: "online" | "offline" | "away";
  email?: string;
  isPinned?: boolean;
  unreadCount?: number;
  isMarkedUnread?: boolean;
};

export type ChatUsersProps = {
  onUserClick?: (user: ChatUser) => void;
  selectedUserId?: number;
  truncateChars?: number;
  onStartNewChat?: () => void;
  onMoreClick?: (payload: {
    userId: number;
    email?: string;
    isPinned?: boolean;
    unreadCount?: number;
    isMarkedUnread?: boolean;
    rect: {
      top: number;
      left: number;
      right: number;
      bottom: number;
      width: number;
      height: number;
    };
  }) => void;
  searchQuery?: string;
  activeMoreUserId?: number;
  newChatUser?: ChatUser;
};
