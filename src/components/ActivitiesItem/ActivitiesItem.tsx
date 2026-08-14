import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";
import { ActivityItemProps } from "./ActivitiesItem.types";

interface ActivityItemSkeletonProps {
  isLoading?: boolean;
}

export default function ActivityItem({
  label,
  timestamp,
  fromLabel,
  toLabel,
  isLoading = false,
}: ActivityItemProps & ActivityItemSkeletonProps) {
  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="self-stretch flex flex-col justify-start items-start gap-2 pb-2 border-b border-neutral-100">
      <div className="self-stretch inline-flex my-2 justify-between items-center">
        <div className="text-neutral-700 text-sm font-bold leading-tight">
          {label}
        </div>
        <div className="text-gray-500 text-xs font-normal leading-none">
          {timestamp}
        </div>
      </div>
      {fromLabel && toLabel && (
        <div className="self-stretch inline-flex justify-start items-center gap-2">
          <div className="text-gray-700 text-xs line-through">{fromLabel}</div>
          <div className="text-gray-500 text-sm leading-tight">to</div>
          <div className="text-indigo-600 text-xs">{toLabel}</div>
        </div>
      )}
    </div>
  );
}
