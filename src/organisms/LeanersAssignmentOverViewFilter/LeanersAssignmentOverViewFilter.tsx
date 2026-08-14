import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import AssignmentFilter from "@/components/AssignmentFilter";
import { Props } from "./LeanersAssignmentOverViewFilter.types";
import styles from "../AssignmentOverViewFilter/AssignmentOverViewFilter.module.css";

export default function LeanersAssignmentOverViewFilter({
  activeFilter,
  setActiveFilter,
}: Props): JSX.Element {
  return (
    <div className={styles.style1}>
      {/* Desktop-only title */}
      <div className={`${styles.style2} hidden sm:block`}>
        <AssignmentPageTitle title="Assignments" className={styles.style3} />
      </div>

      <div className={styles.style4}>
        <div className="w-full flex items-center gap-4">
          {/* Mobile-only filter */}
          <div className="block sm:hidden w-full">
            <AssignmentFilter
              options={["Week", "Month", "Year"]}
              activeOption={activeFilter}
              onOptionChange={setActiveFilter}
            />
          </div>
          {/* Desktop-only filter */}
          <div className="hidden sm:block w-full">
            <AssignmentFilter
              options={["Week", "Month", "Year"]}
              activeOption={activeFilter}
              onOptionChange={setActiveFilter}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
