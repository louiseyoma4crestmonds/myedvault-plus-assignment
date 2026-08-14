import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { formatTo12Hour } from "@/utils/dateUtils";
import { MessageBubbleProps } from "./MessageBubble.types";
import styles from "./MessageBubble.module.css";

export default function MessageBubble({
  content,
  time,
  isSender,
  highlight,
}: MessageBubbleProps): JSX.Element {
  const bubbleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = bubbleRef.current;
    if (!el) return;
    const scrollParent = el.closest(".custom-scrollbar") as HTMLElement | null;
    if (scrollParent) {
      scrollParent.scrollTop = scrollParent.scrollHeight;
    }
  }, [content, time, isSender]);

  return (
    <div
      ref={bubbleRef}
      className={`${styles.container} ${isSender ? styles.justifyEnd : styles.justifyStart}`}
    >
      <div
        className={`${styles.bubble} ${isSender ? styles.bubbleSender : styles.bubbleReceiver} ${highlight ? styles.highlighted : ""}`}
      >
        {isSender ? (
          <div className={styles.tailRight}>
            <Image
              src="/icons/Polygon-sender.svg"
              alt=""
              width={13}
              height={25}
            />
          </div>
        ) : (
          <div className={styles.tailLeft}>
            <Image src="/icons/Polygon-11.svg" alt="" width={12} height={25} />
          </div>
        )}
        <div className={styles.contentText}>{content}</div>
        <div className={styles.deliveredRow}>
          <div className={styles.deliveredText}>Delivered:</div>
          <div className={styles.deliveredText}>{formatTo12Hour(time)}</div>
        </div>
      </div>
    </div>
  );
}
