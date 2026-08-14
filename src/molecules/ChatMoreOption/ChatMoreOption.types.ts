export type ChatMoreOptionProps = {
  onViewProfile: () => void;
  onClose?: () => void;
  isFromHeader?: boolean;
  targetEmail?: string;
  isPinned?: boolean;
  onPinToggle?: (newPinned: boolean) => void;
  showPinOption?: boolean;
  unreadCount?: number;
  isMarkedUnread?: boolean;
};
