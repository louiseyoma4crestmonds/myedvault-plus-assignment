import styles from "./SearchField.module.css";
import { SearchFieldProps } from "./SearchField.types";

function SearchField({
  text,
  value = "",
  onChange = () => {},
  onKeyPress = () => {},
}: SearchFieldProps): JSX.Element {
  return (
    <input
      type="text"
      className={styles.style3}
      placeholder={text}
      data-cy="assignment-search"
      value={value}
      onChange={onChange}
      onKeyPress={onKeyPress}
    />
  );
}

export default SearchField;
