export type Status = "online" | "offline" | "away";

export type ChatAreaHeaderProps = {
  name: string;
  role: string;
  avatar: string;
  status: Status;
  targetEmail?: string;
  isPinned?: boolean;
  isMoreMenuOpen?: boolean;
  onMoreClick?: (payload: {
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
  onBackClick?: () => void;
};
