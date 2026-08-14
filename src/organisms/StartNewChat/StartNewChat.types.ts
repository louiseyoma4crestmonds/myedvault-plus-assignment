export type ChatUser = {
  id: number;
  name: string;
  role: string;
  avatar: string;
  status: "online" | "offline" | "away";
};

export type StartNewChatProps = {
  title?: string;
  onStart?: () => void;
  hasChatHistory?: boolean;
  onShowUsersList?: (show: boolean) => void;
  onUserSelected?: (user: ChatUser) => void;
  onMoreClick?: (payload: {
    userId: number;
    rect: {
      top: number;
      left: number;
      right: number;
      bottom: number;
      width: number;
      height: number;
    };
  }) => void;
  selectedUserId?: number;
  searchQuery?: string;
  showUsersList?: boolean;
};
