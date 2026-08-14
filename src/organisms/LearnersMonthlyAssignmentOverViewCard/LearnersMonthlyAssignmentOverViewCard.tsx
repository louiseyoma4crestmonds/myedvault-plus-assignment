import { useEffect, useState } from "react";
import LearnerOverViewCard from "@/molecules/LearnerOverViewCard";
import { getLearnerMonthlyStat } from "../../services/apiCalls/assignment";

import { CardType } from "./LearnersMonthlyAssignmentOverViewCard.types";

export default function LearnersMonthlyAssignmentOverViewCard(): JSX.Element {
  const [cards, setCards] = useState<CardType[]>([]);

  // Helper: choose color based on percentage sign
  const getPercentageColor = (value: number) =>
    value < 0 ? "text-red-600" : "text-green-600";

  useEffect(() => {
    const fetchStats = async () => {
      const token = sessionStorage.getItem("token"); // adjust if stored differently
      if (!token) return;

      const data = await getLearnerMonthlyStat(token);
      if (!data || data.status !== "success") return;

      const newCards: CardType[] = [
        {
          title: "Total Assignments",
          value: data.total_assignments.current,
          percentage: `${data.total_assignments.percentage_change}%`,
          percentageColor: getPercentageColor(
            data.total_assignments.percentage_change
          ),
          subtitle: "From Last Month",
        },
        {
          title: "Completed",
          value: data.submission_statuses.Approved.current,
          percentage: `${data.submission_statuses.Approved.percentage_change}%`,
          percentageColor: getPercentageColor(
            data.submission_statuses.Approved.percentage_change
          ),
          subtitle: "From Last Month",
        },
        {
          title: "Pending Reviews",
          value: data.submission_statuses["Pending review"].current,
          percentage: `${data.submission_statuses["Pending review"].percentage_change}%`,
          percentageColor: getPercentageColor(
            data.submission_statuses["Pending review"].percentage_change
          ),
          subtitle: "From Last Month",
        },
        {
          title: "Overdue Assignments",
          value: data.overdue_assignments.current,
          percentage: `${data.overdue_assignments.percentage_change}%`,
          percentageColor: getPercentageColor(
            data.overdue_assignments.percentage_change
          ),
          subtitle: "From Last Month",
        },
        {
          title: "Feedback Received",
          value: data.submission_statuses["Feedback provided"].current,
          percentage: `${data.submission_statuses["Feedback provided"].percentage_change}%`,
          percentageColor: getPercentageColor(
            data.submission_statuses["Feedback provided"].percentage_change
          ),
          subtitle: "From Last Month",
        },
      ];

      setCards(newCards);
    };

    fetchStats();
  }, []);

  return <LearnerOverViewCard cards={cards} data-cy="stats-month" />;
}
