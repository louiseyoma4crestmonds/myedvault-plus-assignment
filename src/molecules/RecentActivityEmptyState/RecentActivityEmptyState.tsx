import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import RecentActivityEmptyStateImage from "@/atoms/RecentActivityEmptyStateImage/RecentActivityEmptyStateImage";
import styles from "./RecentActivityEmptyState.module.css";

export default function RecentActivityEmptyState(): JSX.Element {
  return (
    <div className="self-stretch flex flex-col justify-center items-center gap-4">
      <RecentActivityEmptyStateImage />

      <AssignmentPageTitle
        className={styles.style1}
        title="You have no activities yet."
      />
    </div>
  );
}
