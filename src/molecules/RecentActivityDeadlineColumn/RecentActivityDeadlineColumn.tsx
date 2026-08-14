import React from "react";
import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import { useScreenSize } from "@/hooks/screenSize";
import { RecentActivityDeadlineColumnProps } from "./RecentActivityDeadlineColumn.types";

export default function RecentActivityDeadlineColumn({
  activities,
  onSortClick,
  sortDirection,
}: RecentActivityDeadlineColumnProps): JSX.Element {
  const { isMobile } = useScreenSize();

  const isPastDate = (dateStr: string) => {
    const today = new Date();
    const date = new Date(dateStr);
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    return date < today;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB");
  };

  const getStatusBadgeClasses = (status: string) => {
    switch (status) {
      case "New":
        return "text-blue-500 bg-blue-100";
      case "Pending review":
        return "text-gray-800 bg-gray-100";
      case "Pending Approval":
        return "text-orange-600 bg-orange-100";
      case "Feedback provided":
        return "text-red-800 bg-red-50";
      case "Approved":
        return "text-green-600 bg-green-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="w-full flex flex-col items-start justify-start text-sm">
      <AssignmentColumnHeading
        title="Deadline"
        align="end"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
      />
      {activities.map((activity) => (
        <AssignmentItem
          key={activity.id}
          align="end"
          hoverable={false}
          mobileAlign="end"
          label={
            isMobile ? (
              <div className="w-full flex flex-col items-end gap-1 sm:flex-row sm:items-center sm:justify-end sm:gap-2">
                <div
                  className={
                    isPastDate(activity.deadline)
                      ? "text-red-500"
                      : "text-inherit"
                  }
                >
                  {formatDate(activity.deadline)}
                </div>
                {activity.status && (
                  <div className="flex justify-end w-full sm:w-auto">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${getStatusBadgeClasses(activity.status)}`}
                    >
                      {activity.status}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <span
                className={
                  isPastDate(activity.deadline)
                    ? "text-red-500"
                    : "text-inherit"
                }
              >
                {formatDate(activity.deadline)}
              </span>
            )
          }
        />
      ))}
    </div>
  );
}
