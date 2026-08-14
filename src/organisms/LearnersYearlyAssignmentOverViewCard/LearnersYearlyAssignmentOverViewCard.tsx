import { useEffect, useState } from "react";
import LearnerOverViewCard from "@/molecules/LearnerOverViewCard";
import { getLearnerYearlyStat } from "../../services/apiCalls/assignment";
import { CardType } from "./LearnersYearlyAssignmentOverViewCard.types";

export default function LearnersYearlyAssignmentOverViewCard(): JSX.Element {
  const [cards, setCards] = useState<CardType[]>([]);

  // Helper to determine percentage text color
  const getPercentageColor = (value: number) =>
    value < 0 ? "text-red-600" : "text-green-600";

  useEffect(() => {
    const fetchStats = async () => {
      const token = sessionStorage.getItem("token");
      if (!token) return;

      const data = await getLearnerYearlyStat(token);
      if (!data || data.status !== "success") return;

      const newCards: CardType[] = [
        {
          title: "Total Assignments",
          value: data.total_assignments.current,
          percentage: `${data.total_assignments.percentage_change}%`,
          percentageColor: getPercentageColor(
            data.total_assignments.percentage_change
          ),
          subtitle: "From Last Year",
        },
        {
          title: "Completed",
          value: data.submission_statuses.Approved.current,
          percentage: `${data.submission_statuses.Approved.percentage_change}%`,
          percentageColor: getPercentageColor(
            data.submission_statuses.Approved.percentage_change
          ),
          subtitle: "From Last Year",
        },
        {
          title: "Pending Reviews",
          value: data.submission_statuses["Pending review"].current,
          percentage: `${data.submission_statuses["Pending review"].percentage_change}%`,
          percentageColor: getPercentageColor(
            data.submission_statuses["Pending review"].percentage_change
          ),
          subtitle: "From Last Year",
        },
        {
          title: "Overdue Assignments",
          value: data.overdue_assignments.current,
          percentage: `${data.overdue_assignments.percentage_change}%`,
          percentageColor: getPercentageColor(
            data.overdue_assignments.percentage_change
          ),
          subtitle: "From Last Year",
        },
        {
          title: "Feedback Received",
          value: data.submission_statuses["Feedback provided"].current,
          percentage: `${data.submission_statuses["Feedback provided"].percentage_change}%`,
          percentageColor: getPercentageColor(
            data.submission_statuses["Feedback provided"].percentage_change
          ),
          subtitle: "From Last Year",
        },
      ];

      setCards(newCards);
    };

    fetchStats();
  }, []);

  return <LearnerOverViewCard cards={cards} data-cy="stats-year" />;
}
