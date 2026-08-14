import React from "react";
import NotificationTitle from "@/atoms/NotificationTitle";
import NotificationCount from "@/atoms/NotificationCount";
import NotificationMarkAllRead from "@/atoms/NotificationMarkAllRead";
import NotificationTabs from "@/atoms/NotificationTabs";
import NotificationStrokeIcon from "@/atoms/NotificationStrokeIcon";
import { BlackCloseCircle } from "@/atoms/BlackCloseCircle";
import styles from "./NotificationHeader.module.css";

interface NotificationHeaderProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
  count: number;
  onClose?: () => void;
  tabs: { id: string; label: string }[];
  onMarkAllRead?: () => void;
  hasUnread?: boolean;
}

export default function NotificationHeader({
  activeTab,
  setActiveTab,
  count,
  onClose,
  tabs,
  onMarkAllRead,
  hasUnread,
}: NotificationHeaderProps) {
  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        <div className={styles.style3}>
          <div className={styles.style4}>
            <NotificationTitle />
            <div className={styles.style5}>
              <NotificationCount count={count} />
            </div>
          </div>
        </div>
        <div className={styles.style6}>
          {count > 0 && hasUnread && (
            <NotificationMarkAllRead onClick={onMarkAllRead} />
          )}
          <div className={styles.style7}>
            <NotificationStrokeIcon />
            <BlackCloseCircle onClick={onClose} />
          </div>
        </div>
      </div>
      <NotificationTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabs={tabs}
      />
    </div>
  );
}
