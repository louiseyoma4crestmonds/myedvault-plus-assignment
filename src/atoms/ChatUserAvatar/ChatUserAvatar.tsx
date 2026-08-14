import Image from "next/image";
import { ChatUserAvatarProps } from "./ChatUserAvatar.types";
import styles from "./ChatUserAvatar.module.css";

export default function ChatUserAvatar({
  name,
  avatar,
  status,
  size = 50,
  className,
}: ChatUserAvatarProps): JSX.Element {
  return (
    <div className="relative">
      <Image
        width={size}
        height={size}
        src={avatar}
        alt={name}
        className={`${styles.avatar} ${className ?? ""}`.trim()}
      />
      <span
        className={`absolute bottom-1 right-1 w-3 h-3 rounded-full border border-white ${
          status === "online"
            ? "bg-green-600"
            : status === "away"
              ? "bg-orange-400"
              : "bg-red-500"
        }`}
      />
    </div>
  );
}
