export interface ChatMessage {
  id: number;
  message: string;
  timestamp: string;
}

export interface ChatUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  is_online: boolean;
}

export interface UserChat {
  user: ChatUser;
  messages: ChatMessage[];
}

export type ChatSearchResultItemProps = {
  chat: UserChat;
  message: ChatMessage;
  onNavigateToMessage: (payload: {
    user: {
      id: number;
      name: string;
      role: string;
      avatar: string;
      status: "online" | "offline" | "away";
      email?: string;
      isPinned?: boolean;
    };
    messageId: string;
  }) => void;
  onClose: () => void;
};
