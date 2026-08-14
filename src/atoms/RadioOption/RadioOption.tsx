import Image from "next/image";
import styles from "./RadioOption.module.css";

interface RadioOptionProps {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}

export default function RadioOption({
  label,
  isSelected,
  onSelect,
}: RadioOptionProps): JSX.Element {
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect();
    }
  };
  return (
    <div
      className={styles.optionWrapper}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      role="radio"
      aria-checked={isSelected}
      tabIndex={0}
    >
      <div
        className={`${styles.radioBase} ${
          isSelected ? styles.radioSelected : styles.radioUnselected
        }`}
      >
        {isSelected && (
          <Image src="/icons/check.svg" alt="Check" width={16} height={16} />
        )}
      </div>
      <div className={styles.optionLabel}>{label}</div>
    </div>
  );
}
