import React from "react";

import AssignmentColumnHeading from "@/atoms/AssignmentColumnHeading";
import AssignmentItem from "@/atoms/AssignmentItem/AssignmentItem";
import { useScreenSize } from "@/hooks/screenSize";
import { truncate } from "@/helpers/truncate";

import { RecentActivityAssignmentsColumnProps } from "./RecentActivityAssignmentsColumn.types";

const truncateText = (text: string, maxLength = 20) =>
  text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;

export default function RecentActivityAssignmentsColumn({
  activities,
  onSortClick,
  sortDirection,
  onAssignmentClick,
}: RecentActivityAssignmentsColumnProps): JSX.Element {
  const { isMobile } = useScreenSize();

  return (
    <div className="w-full flex flex-col items-start justify-start text-sm">
      <AssignmentColumnHeading
        title="Assignments"
        iconSrc="/icons/caret-sort.svg"
        onSortClick={onSortClick}
        sortDirection={sortDirection}
        mobileJustifyEnd={false}
      />
      {activities.map((activity) => (
        <div
          key={activity.id}
          onClick={() => onAssignmentClick?.(activity.id)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onAssignmentClick?.(activity.id);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label={`View details for ${activity.assignment}`}
          className="w-full cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded"
        >
          <AssignmentItem
            hoverable={!isMobile}
            mobileAlign="start"
            label={
              isMobile ? (
                <div className="flex justify-between items-start py-2">
                  <div className="flex flex-col flex-1 mr-3 min-w-0">
                    <div className="font-medium text-gray-800 mb-0.5 whitespace-nowrap overflow-hidden text-ellipsis text-[0.8125rem] leading-5 sm:text-sm sm:mb-1">
                      {truncate(activity.assignment, isMobile ? 25 : 15)}
                    </div>
                    <div className="text-gray-500 text-xs whitespace-nowrap overflow-hidden text-ellipsis flex items-center gap-1 sm:text-[0.8125rem]">
                      <span className="font-medium text-gray-600 text-[0.6875rem] sm:hidden">
                        Activity:
                      </span>
                      {truncateText(activity.activity)}
                    </div>
                  </div>
                </div>
              ) : (
                <span className="whitespace-nowrap overflow-hidden text-ellipsis block w-full">
                  {truncate(activity.assignment, isMobile ? 30 : 15)}
                </span>
              )
            }
            className="w-full"
          />
        </div>
      ))}
    </div>
  );
}
