import { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import { DropdownMenu } from "@/atoms/DropdownMenu/DropdownMenu";
import { MobileStatusProps, StatusType } from "./MobileStatus.types";
import styles from "./MobileStatus.module.css";

const STATUS_OPTIONS = [
  { value: "pending", label: "Pending Review" },
  { value: "feedback", label: "Feedback Provided" },
  { value: "approved", label: "Approved" },
] as const;

export default function MobileStatus({
  activeStatus,
  setActiveStatus,
  className = "",
}: MobileStatusProps): JSX.Element {
  const [showOptions, setShowOptions] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setShowOptions((prev) => !prev);

  const handleSelect = (status: StatusType) => {
    setActiveStatus(status);
    setShowOptions(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowOptions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const activeOption = useMemo(
    () =>
      STATUS_OPTIONS.find((opt) => opt.value === activeStatus) ||
      STATUS_OPTIONS[0],
    [activeStatus]
  );

  const dropdownItems = useMemo(
    () =>
      STATUS_OPTIONS.map((option) => ({
        ...option,
        active: activeStatus === option.value,
      })),
    [activeStatus]
  );

  return (
    <div className={`${styles.container} ${className}`} ref={dropdownRef}>
      <div
        onClick={toggleDropdown}
        onKeyDown={(e) => e.key === "Enter" && toggleDropdown()}
        role="button"
        tabIndex={0}
        className={styles.trigger}
        data-cy="status-filter-toggle"
      >
        <div className={styles.triggerContent}>
          <Image
            src="/icons/mobileSort.svg"
            width={12}
            height={12}
            alt={activeOption.label}
            className={styles.triggerIcon}
          />
          <span className={styles.triggerLabel}>
            Status: {activeOption.label}
          </span>
        </div>
        <Image
          className={styles.dropdownIcon}
          width={20}
          height={20}
          alt="Sort"
          src="/icons/sortdownarrow.svg"
        />
      </div>

      {showOptions && (
        <div className={styles.dropdownMenu}>
          <DropdownMenu
            items={dropdownItems}
            activeValue={activeStatus}
            onSelect={(value) => handleSelect(value as StatusType)}
            testIdPrefix="status-option"
          />
        </div>
      )}
    </div>
  );
}
