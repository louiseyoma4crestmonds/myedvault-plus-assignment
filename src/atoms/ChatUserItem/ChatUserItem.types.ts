export type Status = "online" | "offline" | "away";

export type ChatUserItemProps = {
  id: number;
  name: string;
  role: string;
  avatar: string;
  status: Status;
};
