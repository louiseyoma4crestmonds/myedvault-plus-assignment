export type Message = {
  id: string;
  content: React.ReactNode;
  time: string;
  isSender: boolean;
  isRead?: boolean;
  type: "message" | "date";
};

export type ChatAreaBodyProps = {
  targetEmail?: string;
  highlightMessageId?: string;
};
