import SearchField from "@/atoms/SearchField";
import { AssignmentSearchProps } from "./AssignmentSearch.types";
import styles from "./AssignmentSearch.module.css";

export default function AssignmentSearch({
  value,
  onChange,
  className = "",
}: AssignmentSearchProps): JSX.Element {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={`${styles.style1} ${className}`}>
      <SearchField text="Search" value={value} onChange={handleSearchChange} />
      {/* <SearchButton src="/icons/assignsearch.svg" width={18} height={18} /> */}
    </div>
  );
}
