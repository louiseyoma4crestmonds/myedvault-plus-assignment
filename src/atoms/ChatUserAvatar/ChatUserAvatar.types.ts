export type Status = "online" | "offline" | "away";

export type ChatUserAvatarProps = {
  name: string;
  avatar: string;
  status: Status;
  size?: number;
  className?: string;
};
