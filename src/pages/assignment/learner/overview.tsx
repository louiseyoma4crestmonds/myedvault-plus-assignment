import AppLayout from "src/Candidate/layouts/Course-library/AppLayout/AppLayout";
import LeanersAssignmentOverViewFilter from "@/organisms/LeanersAssignmentOverViewFilter";
import LearnerRecentActivity from "@/organisms/LearnerRecentActivity/LearnerRecentActivity";
import LearnersAssignmentChart from "@/organisms/LearnersAssignmentChart";
import LearnersCourseAssignment from "@/organisms/learnersCourseAssignment";
import LearnersMonthlyAssignmentOverViewCard from "@/organisms/LearnersMonthlyAssignmentOverViewCard";
import LearnersWeeklyAssignmentOverViewCard from "@/organisms/LearnersWeeklyAssignmentOverViewCard";
import LearnersYearlyAssignmentOverViewCard from "@/organisms/LearnersYearlyAssignmentOverViewCard";
import { LoginProps } from "@/services/dataTypeDefinition.type";
import React, { useState } from "react";


export default function Overview(props: LoginProps): JSX.Element {
  const { userData } = props;
  const [activeFilter, setActiveFilter] = useState<string>("Week");

  const renderStats = () => {
    switch (activeFilter) {
      case "Month":
        return <LearnersMonthlyAssignmentOverViewCard />;
      case "Year":
        return <LearnersYearlyAssignmentOverViewCard />;
      case "Week":
      default:
        return <LearnersWeeklyAssignmentOverViewCard />;
    }
  };

  return (
    <AppLayout pageTitle="Assignments" userData={userData} title="Assignments">
      <div className="overflow-y-auto max-h-[calc(100vh-8rem)] sm:max-h-[calc(100vh-5rem)]">
        <div className="sm:m-2">
          <div className="relative sm:items-center sm:justify-between text-left text-[20px] text-[#3c3c3c] m-4">
            <LeanersAssignmentOverViewFilter
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
            />
            {renderStats()}

            <LearnersAssignmentChart />

            <LearnersCourseAssignment />

            <LearnerRecentActivity />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
