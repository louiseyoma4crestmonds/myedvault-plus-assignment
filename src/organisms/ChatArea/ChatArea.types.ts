export type Status = "online" | "offline" | "away";

export type ChatAreaUser = {
  name: string;
  role: string;
  avatar: string;
  status: Status;
  email?: string;
  isPinned?: boolean;
};

export type ChatAreaProps = {
  user: ChatAreaUser;
  onMessageSent?: () => void;
  isHeaderMenuOpen?: boolean;
  onHeaderMoreClick?: (payload: {
    email?: string;
    isPinned?: boolean;
    rect: {
      top: number;
      left: number;
      right: number;
      bottom: number;
      width: number;
      height: number;
    };
  }) => void;
  onHeaderBackClick?: () => void;
  highlightMessageId?: string;
};
