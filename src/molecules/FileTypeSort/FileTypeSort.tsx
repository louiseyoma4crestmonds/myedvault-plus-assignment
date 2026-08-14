import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import { DropdownMenu } from "@/atoms/DropdownMenu/DropdownMenu";
import { FileTypeSortProps, FileTypeOption } from "./FileTypeSort.types";
import { getFileIcon, SUPPORTED_FILE_TYPES } from "../../helpers/fileIconUtils";
import styles from "./FileTypeSort.module.css";

const FILE_TYPES: FileTypeOption[] = [
  { value: "all", label: "All" },
  ...SUPPORTED_FILE_TYPES.map((type) => ({
    value: type.value,
    label: type.label,
    typeValue: type.value,
    extensions: type.extensions,
  })),
];
export default function FileTypeSort({
  active,
  onFileTypeChange,
}: FileTypeSortProps): JSX.Element {
  const [showOptions, setShowOptions] = useState(false);
  const availableFileTypes = useMemo(
    () =>
      FILE_TYPES.map((type) => ({
        ...type,
        label:
          type.label.charAt(0).toUpperCase() +
          type.label.slice(1).toLowerCase(),
        icon:
          type.value === "all"
            ? "/icons/file-all.svg"
            : getFileIcon(type.value),
        active: active === type.value,
      })),
    [active]
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setShowOptions((prev) => !prev);
  const handleSelect = (fileType: string) => {
    onFileTypeChange(fileType);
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

  // Get active file type with fallback
  const activeFileType = useMemo(() => {
    if (active) {
      // First try to find exact match
      let type = availableFileTypes.find(
        (ft) => ft.value === active.toLowerCase()
      );
      if (type) return type;

      // Then try to find by extension
      const activeExt = active.toLowerCase();
      type = availableFileTypes.find((ft) =>
        (ft as any).extensions?.includes(activeExt)
      );
      if (type) return type;
    }
    return availableFileTypes[0];
  }, [active, availableFileTypes]);

  return (
    <div
      ref={dropdownRef}
      className={`relative flex items-center ${styles.style1}`}
    >
      <div
        onClick={toggleDropdown}
        onKeyDown={(e) => e.key === "Enter" && toggleDropdown()}
        role="button"
        tabIndex={0}
        className={styles.style2}
        data-cy="file-type-filter-toggle"
      >
        <div className={`flex items-center ${styles.style3}`}>
          <Image
            src="/icons/setting-4.svg"
            width={26}
            height={26}
            alt={activeFileType.label}
            className="mr-2"
          />
          <span className="whitespace-nowrap">
            Filter by: {activeFileType.label}
          </span>
        </div>
        <Image
          className={styles.style4}
          width={20}
          height={20}
          alt="Sort"
          src="/icons/sortdown.svg"
        />
      </div>

      {showOptions && (
        <div className="absolute top-full right-0 z-50 mt-1">
          <DropdownMenu
            items={availableFileTypes}
            activeValue={active}
            onSelect={handleSelect}
            testIdPrefix="file-type-option"
          />
        </div>
      )}
    </div>
  );
}
