import Image from "next/image";
import { ChatUserItemProps } from "./ChatUserItem.types";
import styles from "./ChatUserItem.module.css";

export default function ChatUserItem({
  id,
  name,
  role,
  avatar,
  status,
}: ChatUserItemProps): JSX.Element {
  return (
    <div key={id} className={styles.style1}>
      <div className="relative">
        <Image
          width={50}
          height={50}
          src={avatar}
          alt={name}
          className={styles.style2}
        />
        <span
          className={`absolute bottom-1 right-1 w-3 h-3 rounded-full border border-white ${
            status === "online"
              ? "bg-green-600"
              : status === "away"
                ? "bg-orange-400"
                : "bg-neutral-400"
          }`}
        />
      </div>
      <div className={styles.style3}>
        <p className={styles.style4}>{name}</p>
        <p className={styles.style5}>{role}</p>
      </div>
    </div>
  );
}
