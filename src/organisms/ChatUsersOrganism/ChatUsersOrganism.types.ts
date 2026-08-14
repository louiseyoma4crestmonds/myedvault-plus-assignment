export type ChatUser = {
  id: number;
  name: string;
  role: string;
  avatar: string;
  status: "online" | "offline" | "away";
  email?: string;
};

export type ChatUsersOrganismProps = {
  onUserClick?: (user: ChatUser) => void;
  searchQuery?: string;
};
