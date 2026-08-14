import ChatSearch from "@/molecules/ChatSearch/ChatSearch";
import ChatTitle from "@/atoms/ChatTitle";
import styles from "./ChatTop.module.css";

export default function ChatTop({
  value,
  onChange,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}): JSX.Element {
  return (
    <div className={styles.container}>
      <ChatTitle title="Chat" />
      <ChatSearch value={value} onChange={onChange} />
    </div>
  );
}
