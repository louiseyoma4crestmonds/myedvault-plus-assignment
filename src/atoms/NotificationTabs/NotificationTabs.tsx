import React, { useState, useRef, useEffect } from "react";
import WhiteArrowRight from "@/atoms/WhiteArrowRight";
import WhiteArrowLeft from "@/atoms/WhiteArrowLeft";
import styles from "./NotificationTabs.module.css";

interface NotificationTabsProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
  tabs: { id: string; label: string }[];
}

export default function NotificationTabs({
  activeTab,
  setActiveTab,
  tabs,
}: NotificationTabsProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 5);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      checkScroll();
      container.addEventListener("scroll", checkScroll);
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (container) {
        container.removeEventListener("scroll", checkScroll);
      }
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const handleRightArrowClick = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 150,
        behavior: "smooth",
      });
    }
  };

  const handleLeftArrowClick = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -150,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={styles.style1}>
      <div ref={scrollContainerRef} className={styles.style2}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`${styles.style3} ${activeTab === tab.id ? styles.style4 : styles.style5}`}
            aria-pressed={activeTab === tab.id}
          >
            {tab.label}
            {activeTab === tab.id && <div className={styles.style6} />}
          </button>
        ))}
      </div>
      {showLeftArrow && (
        <button
          className={styles.style7}
          onClick={handleLeftArrowClick}
          aria-label="Scroll left"
        >
          <WhiteArrowLeft />
        </button>
      )}
      {showRightArrow && (
        <button
          className={styles.style8}
          onClick={handleRightArrowClick}
          aria-label="Scroll right"
        >
          <WhiteArrowRight />
        </button>
      )}
    </div>
  );
}
