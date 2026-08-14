import { useState, useCallback, useEffect, useRef } from "react";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import Image from "next/image";
import RadioOption from "@/atoms/RadioOption";
import {
  LearnerFilterByProps,
  FileTypeOption,
  FileType,
} from "./TrainerFilterBy.types";
import styles from "./TrainerFilterBy.module.css";

const fileTypeOptions: FileTypeOption[] = [
  { value: "all", label: "All" },
  { value: "pdf", label: "PDF" },
  { value: "doc", label: "Word" },
  { value: "xls", label: "Excel" },
  { value: "ppt", label: "PowerPoint" },
  { value: "jpg", label: "Image" },
  { value: "url", label: "URL" },
];

export default function TrainerFilterBy({
  onClose,
  onFileTypeChange,
  activeFileType = "all",
}: LearnerFilterByProps): JSX.Element {
  const [selectedFileType, setSelectedFileType] = useState<FileType>(
    activeFileType as FileType
  );

  // Initialize state with props
  useEffect(() => {
    if (
      activeFileType &&
      fileTypeOptions.some((opt) => opt.value === activeFileType)
    ) {
      setSelectedFileType(activeFileType as FileType);
    }
  }, [activeFileType]);

  const handleApplyFilters = useCallback(() => {
    onFileTypeChange?.(selectedFileType);
    onClose();
  }, [onFileTypeChange, onClose, selectedFileType]);

  const optionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Scroll to the selected option when it changes
  useEffect(() => {
    if (selectedFileType && optionRefs.current[selectedFileType]) {
      optionRefs.current[selectedFileType]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
    }
  }, [selectedFileType]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLElement>, action: () => void) => {
      if (["Enter", " "].includes(event.key)) {
        event.preventDefault();
        action();
      }
    },
    []
  );

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Filter by</h2>
        <div
          onClick={onClose}
          onKeyDown={(e) => handleKeyDown(e, onClose)}
          role="button"
          tabIndex={0}
          className={styles.closeButton}
          aria-label="Close filter modal"
        >
          <Image
            src="/icons/x.svg"
            alt=""
            width={20}
            height={20}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* File Type Filter Section */}
      <div className={styles.filterSection}>
        <div className={styles.sectionTitle}>File type</div>
        <div
          className={styles.optionsContainer}
          role="radiogroup"
          aria-label="Filter by"
        >
          {fileTypeOptions.map((option) => {
            const isSelected = selectedFileType === option.value;
            return (
              <div
                key={`filetype-${option.value}`}
                ref={(el) => {
                  optionRefs.current[option.value] = el;
                }}
                role="radio"
                aria-checked={isSelected}
                tabIndex={0}
                className={styles.optionItem}
                onClick={() => setSelectedFileType(option.value)}
                onKeyDown={(e) =>
                  handleKeyDown(e, () => setSelectedFileType(option.value))
                }
              >
                <RadioOption
                  label={option.label}
                  isSelected={isSelected}
                  onSelect={() => setSelectedFileType(option.value)}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.footer}>
        <ButtonWithoutFillColor
          label="Apply"
          className={styles.applyButton}
          onClick={handleApplyFilters}
          onKeyDown={(e: React.KeyboardEvent<HTMLButtonElement>) =>
            handleKeyDown(e, handleApplyFilters)
          }
        />
      </div>
    </div>
  );
}
