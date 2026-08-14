export type NewHostProps = {
  name?: string;
  role?: string;
  bio?: string;
  photo?: string;
  variant?: "modal" | "page";
  created: (close: boolean) => void;
  show: (close: boolean) => void;
};
