export interface CommentItemProps {
  author: string;
  type: "Comment" | "Feedback";
  date: string;
  text: string;
}
