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
