import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./Sort.module.css";
import { getAllStatuses } from "../../services/apiCalls/assignment";
import { SortProps } from "./Sort.types";

export default function Sort({
  active,
  onStatusChange,
}: SortProps): JSX.Element {
  const [showOptions, setShowOptions] = useState(false);
  const [statusOptions, setStatusOptions] = useState<string[]>(["All"]);
  const [loading, setLoading] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchStatuses = async () => {
      const token = sessionStorage.getItem("token") || "";

      try {
        const response = await getAllStatuses(token);

        if (response && response.statuses) {
          const apiStatuses = response.statuses
            .filter((status: any) => status.status_name !== "All")
            .map((status: any) => status.status_name);

          const options = ["All", ...apiStatuses];

          setStatusOptions(options);
        } else {
          setStatusOptions(["All", "Active", "Overdue"]);
        }
      } catch (error) {
        setStatusOptions(["All", "Active", "Overdue"]);
      } finally {
        setLoading(false);
      }
    };

    fetchStatuses();
  }, []);

  const toggleDropdown = () => setShowOptions((prev) => !prev);

  const handleSelect = (option: string) => {
    onStatusChange(option);
    setShowOptions(false);
  };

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

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingTrigger}>
          <div className={styles.loadingText}>Loading statuses...</div>
        </div>
      </div>
    );
  }

  return (
    <div ref={dropdownRef} className={styles.container}>
      <div
        onClick={toggleDropdown}
        onKeyDown={(e) => e.key === "Enter" && toggleDropdown()}
        role="button"
        tabIndex={0}
        className={styles.trigger}
        data-cy="status-filter-toggle"
      >
        <div className={styles.triggerText}>Filter by: {active}</div>
        <div
          className={`relative w-4 h-4 flex-shrink-0 transition-transform duration-200 ${showOptions ? "rotate-180" : ""}`}
        >
          <Image
            src="/icons/sortdown.svg"
            alt="Sort"
            layout="fill"
            objectFit="contain"
          />
        </div>
      </div>

      {showOptions && (
        <div className={styles.dropdownMenu}>
          {statusOptions
            .filter((option) => option !== active)
            .map((option, idx, arr) => (
              <div
                key={option}
                onClick={() => handleSelect(option)}
                onKeyDown={(e) => e.key === "Enter" && handleSelect(option)}
                role="button"
                tabIndex={0}
                data-cy={`status-option-${option.toLowerCase().replace(/\s/g, "-")}`}
                className={`${styles.option} ${idx !== arr.length - 1 ? styles.optionDivider : ""}`}
              >
                {option}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
