import PinToTopOption from "@/atoms/PinToTopOption";
import UnpinFromTopOption from "@/atoms/UnpinFromTopOption";
import MarkAsUnreadOption from "@/atoms/MarkAsUnreadOption";
import ViewProfileButton from "@/atoms/ViewProfileButton";
import {
  pinProfile,
  unpinProfile,
  getChattedUsers,
  markMessagesRead,
  markMessagesUnread,
} from "@/services/ws_actions";
import Image from "next/image";
import { ChatMoreOptionProps } from "./ChatMoreOption.types";
import styles from "./ChatMoreOption.module.css";

export default function ChatMoreOption({
  onViewProfile,
  onClose,
  isFromHeader,
  targetEmail,
  isPinned,
  onPinToggle,
  showPinOption = true,
  unreadCount,
  isMarkedUnread,
}: ChatMoreOptionProps): JSX.Element {
  const hasUnread = (unreadCount ?? 0) > 0 || isMarkedUnread === true;

  return (
    <div className={styles.container}>
      <div className={styles.optionsWrapper}>
        {showPinOption && targetEmail && isPinned !== true && (
          <div
            className={styles.optionItem}
            onClick={() => {
              pinProfile(targetEmail);
              onPinToggle?.(true);
              getChattedUsers();
              onClose?.();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                pinProfile(targetEmail);
                onPinToggle?.(true);
                getChattedUsers();
                onClose?.();
              }
            }}
            role="button"
            tabIndex={0}
            data-cy="chat-more-pin-to-top"
          >
            <PinToTopOption />
          </div>
        )}
        {showPinOption && targetEmail && isPinned === true && (
          <div
            className={styles.optionItem}
            onClick={() => {
              unpinProfile(targetEmail);
              onPinToggle?.(false);
              getChattedUsers();
              onClose?.();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                unpinProfile(targetEmail);
                onPinToggle?.(false);
                getChattedUsers();
                onClose?.();
              }
            }}
            role="button"
            tabIndex={0}
            data-cy="chat-more-unpin-from-top"
          >
            <UnpinFromTopOption />
          </div>
        )}

        {/* Mark as Read — only when there are unread messages */}
        {!isFromHeader && hasUnread && (
          <div
            className={styles.optionItem}
            onClick={() => {
              if (targetEmail) {
                markMessagesRead(targetEmail);
                getChattedUsers();
                onClose?.();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                if (targetEmail) {
                  markMessagesRead(targetEmail);
                  getChattedUsers();
                  onClose?.();
                }
              }
            }}
            role="button"
            tabIndex={0}
            data-cy="chat-more-mark-as-read"
          >
            <div className={styles.markAsReadWrapper}>
              <Image
                src="/icons/glass.svg"
                width={16}
                height={16}
                alt="Glass icon"
              />
              <div className={styles.markAsReadText}>Mark as Read</div>
            </div>
          </div>
        )}

        {/* Mark as Unread — only when there are no unread messages */}
        {!isFromHeader && !hasUnread && (
          <div
            className={styles.optionItem}
            onClick={() => {
              if (targetEmail) {
                markMessagesUnread(targetEmail);
                getChattedUsers();
                onClose?.();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                if (targetEmail) {
                  markMessagesUnread(targetEmail);
                  getChattedUsers();
                  onClose?.();
                }
              }
            }}
            role="button"
            tabIndex={0}
            data-cy="chat-more-mark-as-unread"
          >
            <MarkAsUnreadOption />
          </div>
        )}
      </div>

      <div
        className={styles.viewProfileWrapper}
        onClick={onViewProfile}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            onViewProfile?.();
          }
        }}
        role="button"
        tabIndex={0}
        data-cy="chat-more-view-profile"
      >
        <ViewProfileButton />
      </div>
    </div>
  );
}
