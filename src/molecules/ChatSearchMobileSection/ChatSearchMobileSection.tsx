import ChatSearchResultsTitle from "@/atoms/ChatSearchResultsTitle";
import ChatSearchResultsCount from "@/atoms/ChatSearchResultsCount";
import ChatSearchCloseIcon from "@/atoms/ChatSearchCloseIcon";
import ChatSearch from "@/molecules/ChatSearch/ChatSearch";
import { ChatSearchMobileSectionProps } from "./ChatSearchMobileSection.types";
import styles from "./ChatSearchMobileSection.module.css";

export default function ChatSearchMobileSection({
  searchQuery,
  onChange,
  onClose,
  onClearSearch,
  count,
}: ChatSearchMobileSectionProps) {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <ChatSearchResultsTitle
          className="text-center justify-start font-['GT_Walsheim_Pro']"
          title="Search Messages"
        />
        <ChatSearchCloseIcon
          onClick={() => {
            onClearSearch?.();
            onClose();
          }}
          width={24}
          height={24}
        />
      </div>
      <div className={styles.search}>
        <ChatSearch
          iconPosition="left"
          placeholder="Search messages or users"
          value={searchQuery}
          onChange={onChange}
          autoFocus
        />
      </div>
      <ChatSearchResultsCount count={count} />
    </div>
  );
}
