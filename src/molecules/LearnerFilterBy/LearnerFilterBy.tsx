import { useState } from "react";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import Image from "next/image";
import RadioOption from "@/atoms/RadioOption";
import styles from "./LearnerFilterBy.module.css";
import { LearnerFilterByProps } from "./LearnerFilterBy.types";

export default function LearnerFilterBy({
  onClose,
  onStatusChange,
  activeStatus,
}: LearnerFilterByProps): JSX.Element {
  const options = ["All", "Active", "Overdue"];
  const [selectedOption, setSelectedOption] = useState(activeStatus || "All");

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerTitle}>Filter by</div>
        <div
          onClick={onClose}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onClose();
            }
          }}
          role="button"
          tabIndex={0}
          className={styles.closeIcon}
        >
          <Image src="/icons/x.svg" alt="Close Modal" width={20} height={20} />
        </div>
      </div>

      {/* Section title */}
      <div className={styles.sectionTitle}>Submission Deadline</div>

      {/* Radio options using the new atom */}
      {options.map((label) => (
        <RadioOption
          key={label}
          label={label}
          isSelected={label === selectedOption}
          onSelect={() => setSelectedOption(label)}
        />
      ))}

      <ButtonWithoutFillColor
        label="Apply"
        className={styles.applyButton}
        onClick={() => {
          if (onStatusChange) {
            onStatusChange(selectedOption);
          }
          onClose();
        }}
      />
    </div>
  );
}
