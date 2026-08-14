import { useState } from "react";
import NewTrainerLayout from "@/layouts/NewTrainerLayout";
import BreadCrum from "@/molecules/BreadCrum/BreadCrum";
import AssignmentOverViewFilter from "@/organisms/AssignmentOverViewFilter/AssignmentOverViewFilter";
import TrainerAssignmentStatsWeek from "@/organisms/TrainerAssignmentStatsWeek/TrainerAssignmentStatsWeek";
import TrainerAssignmentstatsMonth from "@/organisms/TrainerAssignmentStatsMonth";
import TrainerAssignmentStatsYear from "@/organisms/TrainerAssignmentStatsYear";
import AssignmentFilter from "@/components/AssignmentFilter";
import TrainerViewAssignmentByTable from "@/organisms/TrainerViewAssignmentByTable/TrainerViewAssignmentByTable";
import TrainerViewCourseByTable from "@/organisms/TrainerViewCourseByTable";

export default function AssignmentOverviewPage(): JSX.Element {
  const [activeFilter, setActiveFilter] = useState("Week");
  const [viewFilter, setViewFilter] = useState("View by Assignments");

  const renderStats = () => {
    switch (activeFilter) {
      case "Month":
        return (
          <TrainerAssignmentstatsMonth
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
          />
        );
      case "Year":
        return (
          <TrainerAssignmentStatsYear
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
          />
        );
      case "Week":
      default:
        return (
          <TrainerAssignmentStatsWeek
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
          />
        );
    }
  };

  const renderTableView = () => {
    switch (viewFilter) {
      case "View by Courses":
        return (
          <div data-cy="view-courses">
            <TrainerViewCourseByTable />
          </div>
        );
      case "View by Assignments":
      default:
        return (
          <div data-cy="view-assignments">
            <TrainerViewAssignmentByTable />
          </div>
        );
    }
  };

  return (
    <NewTrainerLayout>
      <BreadCrum items={[{ label: "Assignment" }]} />

      <div className="overflow-y-auto max-h-[calc(100vh-11rem)] sm:max-h-[calc(100vh-8rem)]">
        <div className="sm:m-2">
          <div className="relative sm:items-center sm:justify-between text-left text-[20px] text-[#3c3c3c] m-4">
            <AssignmentOverViewFilter
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
            />
            {renderStats()}

            <div className="w-full relative flex flex-col items-start justify-start gap-2 text-left text-base text-[#3c3c3c] pt-4">
              <AssignmentFilter
                options={["View by Assignments", "View by Courses"]}
                activeOption={viewFilter}
                onOptionChange={setViewFilter}
              />
            </div>

            {renderTableView()}
          </div>
        </div>
      </div>
    </NewTrainerLayout>
  );
}
