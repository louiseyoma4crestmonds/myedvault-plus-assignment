import Image from "next/image";
import { SearchButtonProps } from "./SearchButton.types";
import styles from "./SearchButton.module.css";

function SearchButton({
  src,
  alt = "search icon",
  width,
  height,
  onClick,
}: SearchButtonProps): JSX.Element {
  return (
    <button
      type="button"
      className={styles.style1}
      onClick={onClick}
      aria-label={alt}
    >
      <Image
        className={styles.style2}
        width={width}
        height={height}
        alt={alt}
        src={src}
      />
    </button>
  );
}

export default SearchButton;
