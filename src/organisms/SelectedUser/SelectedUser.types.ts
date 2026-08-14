export type ChatUser = {
  id: number;
  name: string;
  role: string;
  avatar: string;
  status: "online" | "offline" | "away";
};

export type SelectedUserProps = {
  user: ChatUser;
  onStartNewChat?: () => void;
};
