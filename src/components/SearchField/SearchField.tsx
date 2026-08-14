import Image from "next/image";
import { SearchFieldProps } from "./SearchField.types";
import styles from "./SearchField.module.css";

export default function SearchField({
  showButton = false,
  iconSrc,
  placeholder = "Search",
  value = "",
  onChange,
  inputWrapperClassName,
  containerClassName,
}: SearchFieldProps): JSX.Element {
  return (
    <div
      className={`flex flex-row items-start justify-start gap-[10px] ${containerClassName}`}
    >
      <div className={styles.style2}>
        <div className={inputWrapperClassName}>
          <Image
            className={styles.style3}
            alt=""
            src={iconSrc}
            width={18}
            height={18}
          />
          <input
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            className={styles.style4}
          />
        </div>
      </div>
      {showButton && (
        <div className={styles.style5}>
          <Image
            alt="search"
            src="/icons/white-search.svg"
            width={18}
            height={18}
          />
        </div>
      )}
    </div>
  );
}
