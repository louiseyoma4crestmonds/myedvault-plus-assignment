import { useState } from "react";
import Image from "next/image";
import styles from "./ItemsPerPageSelector.module.css";

interface ItemsPerPageSelectorProps {
  itemsPerPage: number;
  itemsOptions: number[];
  onItemsPerPageChange?: (n: number) => void;
  hideSelector?: boolean;
  dropdownIcon?: string;
}

export default function ItemsPerPageSelector({
  itemsPerPage,
  itemsOptions,
  onItemsPerPageChange,
  hideSelector = false,
  dropdownIcon = "/icons/sm-triangle-down.svg",
}: ItemsPerPageSelectorProps): JSX.Element | null {
  const [showItemsDropdown, setShowItemsDropdown] = useState(false);

  if (hideSelector) {
    return null;
  }

  return (
    <div className={styles.style3}>
      <div className={styles.style4}>Show</div>
      <div
        className={styles.style5}
        style={{ position: "relative", marginRight: 8 }}
      >
        <button
          className={styles.style6}
          onClick={() => setShowItemsDropdown(!showItemsDropdown)}
          type="button"
        >
          <span className={styles.style7}>{itemsPerPage}</span>
          <Image
            width={16}
            height={16}
            alt="Dropdown icon"
            src={dropdownIcon}
            className={styles.style8}
          />
        </button>
        {showItemsDropdown && (
          <div className={styles.style9} style={{ zIndex: 10 }}>
            {itemsOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`${styles.style10} ${itemsPerPage === opt ? styles.style11 : styles.style12}`}
                onClick={() => {
                  onItemsPerPageChange?.(opt);
                  setShowItemsDropdown(false);
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
