export type ChatUser = {
  id: number;
  name: string;
  role: string;
  avatar: string;
  status: "online" | "offline" | "away";
  email?: string;
};

export type ChatUsersProps = {
  onUserClick?: (user: ChatUser) => void;
  className?: string;
  searchQuery?: string;
};
