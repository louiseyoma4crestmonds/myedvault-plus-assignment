export interface LeaveModalProps {
  onClose: () => void;
  heading: string[]; // Each line of the heading
  description: string[]; // Each line of the description
  iconSrc: string; // Path to the info icon
  closeIconSrc: string; // Path to the close (X) icon
  cancelButton: {
    label: string;
    onClick?: () => void;
  };
  confirmButton: {
    label: string;
    href: string;
  };
}
