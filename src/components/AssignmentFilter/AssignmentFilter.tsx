import { AssignmentFilterProps } from "./AssignmentFilter.types";
import styles from "./AssignmentFilter.module.css";

export default function AssignmentFilter({
  options,
  activeOption,
  onOptionChange,
}: AssignmentFilterProps): JSX.Element {
  return (
    <div className={styles.style1}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={`${styles.style2} ${
            option === activeOption ? styles.style3 : styles.style4
          }`}
          onClick={() => onOptionChange(option)}
          data-cy={`filter-${option.toLowerCase().replace(/\s/g, "-")}`}
        >
          <span className={styles.style5}>{option}</span>
        </button>
      ))}
    </div>
  );
}
