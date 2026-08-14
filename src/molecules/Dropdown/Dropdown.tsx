import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { DropdownProps } from "./Dropdown.types";
import styles from "./Dropdown.module.css";

function Dropdown(props: DropdownProps) {
  const {
    image,
    dropdownContainer,
    Options,
    selectedOption,
    width,
    height,
    setSelectedOption,
    // defaultValue,
    placeholder,
    dropdownContent,
    prefixLabel,
    searchTerm,
    // setSearchTerm,
    handleSearch,
    type,
  } = props;

  const dropdownRef = useRef<HTMLDivElement>(null);

  const [showDropdown, setShowDropdown] = useState(false);

  const handleOptionClick = (option: any) => {
    setSelectedOption?.(option);
    setShowDropdown(false);
  };

  // useEffect(() => {
  //   setSelectedOption?.(defaultValue || null);
  // }, [defaultValue]);

  // useEffect(() => {
  //   const handleClickOutside = (event: MouseEvent) => {
  //     if (
  //       dropdownRef.current &&
  //       !dropdownRef.current.contains(event.target as Node)
  //     ) {
  //       setShowDropdown(false);
  //     }
  //   };

  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        showDropdown &&
        (event.key === "ArrowDown" || event.key === "ArrowUp")
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showDropdown]);

  const handleKeyPress = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      setShowDropdown(!showDropdown);
    }
  };

  return (
    <div ref={dropdownRef}>
      <div
        className={dropdownContainer}
        onClick={() => setShowDropdown(!showDropdown)}
        onKeyDown={handleKeyPress}
        role="button"
        tabIndex={0}
      >
        {prefixLabel && <span className={styles.prefix}>{prefixLabel} </span>}
        <span> {selectedOption || placeholder} </span>
        <div className={`flex ${showDropdown ? styles.rotated : ""}`}>
          {" "}
          <Image src={image} width={width} height={height} />{" "}
        </div>
      </div>
      {showDropdown && (
        <div className={dropdownContent}>
          {type === "searchable" && (
            <div className=" flex justify-center pt-3 ">
              <div className={styles.searchimgDiv}>
                {" "}
                <Image
                  src="/images/search-icon.svg"
                  width={16}
                  height={16}
                />{" "}
              </div>

              <input
                type="text"
                className={styles.input}
                placeholder="Search"
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
          )}

          {Options.map((option: any, index) => (
            <div
              key={option}
              className={`${styles.dropdownItems} ${
                index !== Options.length - 1
                  ? "border-b border-b-[#F0F0F0]"
                  : ""
              } ${option === "None" ? "text-red-600 text-right " : ""}  `}
              onClick={() => handleOptionClick(option)}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
            >
              {" "}
              {option}{" "}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dropdown;
