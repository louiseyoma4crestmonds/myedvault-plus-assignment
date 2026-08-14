import { useState, useEffect, useRef } from "react";
import { DropdownProps, DropdownOption } from "./Dropdown.types";
import styles from "./Dropdown.module.css";

export default function Dropdown({
  options,
  selectedValue,
  onSelect,
  placeholder = "Select option",
  disabled = false,
  className = "",
  dropdownClassName = "",
  width = "160px",
  maxHeight = "200px",
  position = "right",
  zIndex = 99999,
  dataCy = "dropdown",
  renderTrigger,
}: DropdownProps & {
  renderTrigger?: (props: {
    onClick: () => void;
    isOpen: boolean;
  }) => React.ReactNode;
}): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Normalize options to consistent format
  const normalizedOptions: DropdownOption[] = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option
  );

  const selectedOption = normalizedOptions.find(
    (opt) => opt.value === selectedValue
  );

  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen((prev) => !prev);
    }
  };

  const handleSelect = (value: string) => {
    onSelect(value);
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const positionClass =
    position === "left" ? styles.menuLeft : styles.menuRight;

  return (
    <div ref={dropdownRef} className={`${styles.container} ${className}`}>
      {renderTrigger ? (
        renderTrigger({ onClick: toggleDropdown, isOpen })
      ) : (
        <div
          onClick={toggleDropdown}
          onKeyDown={(e) => e.key === "Enter" && toggleDropdown()}
          role="button"
          tabIndex={disabled ? -1 : 0}
          className={`${styles.trigger} ${disabled ? styles.triggerDisabled : ""}`}
          data-cy={dataCy}
          style={{ width }}
        >
          <span className={styles.label}>
            {selectedOption?.label || placeholder}
          </span>
          <svg
            className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      )}

      {isOpen && !disabled && (
        <div
          className={`${styles.menu} ${positionClass} ${dropdownClassName}`}
          style={{
            width,
            maxHeight,
            zIndex,
          }}
        >
          {normalizedOptions
            .filter((option) => option.value !== selectedValue)
            .map((option, idx, arr) => (
              <div
                key={option.value}
                onClick={() => handleSelect(option.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSelect(option.value)
                }
                role="button"
                tabIndex={0}
                data-cy={`${dataCy}-option-${option.value.toLowerCase().replace(/\s/g, "-")}`}
                className={`${styles.option} ${idx !== arr.length - 1 ? styles.optionDivider : ""}`}
              >
                {option.label}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
