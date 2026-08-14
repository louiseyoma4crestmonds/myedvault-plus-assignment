import Image from "next/image";
import ChatSearchInput from "@/atoms/ChatSearchInput";
import { ChatSearchProps } from "./ChatSearch.types";
import styles from "./ChatSearch.module.css";

export default function ChatSearch({
  className,
  placeholder,
  iconPosition = "right",
  value,
  onChange,
  onFocus,
  autoFocus,
}: ChatSearchProps): JSX.Element {
  return (
    <div className={`${className ?? styles.defaultSize} ${styles.container}`}>
      {iconPosition === "left" && (
        <Image src="/icons/search.svg" alt="search" width={18} height={18} />
      )}
      <ChatSearchInput
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        autoFocus={autoFocus}
      />
      {iconPosition !== "left" && (
        <Image src="/icons/search.svg" alt="search" width={18} height={18} />
      )}
    </div>
  );
}
