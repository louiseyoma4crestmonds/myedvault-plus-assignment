import { useEffect, useState } from "react";
import TrainerStatusCard from "@/components/TrainerStatusCard";
import { getAssignmentAndSubmissionCounts } from "src/services/apiCalls/assignment";
import { Stat, Props } from "./TrainerAssignmentStatsWeek.types";

export default function TrainerAssignmentStatsWeek({
  activeFilter,
  setActiveFilter,
}: Props): JSX.Element {
  const [stats, setStats] = useState<Stat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeeklyStats = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const tenantIdStr = sessionStorage.getItem("tenant_id");
        const tenantId = parseInt(tenantIdStr || "", 10);

        if (!token || Number.isNaN(tenantId)) {
          return;
        }

        const response = await getAssignmentAndSubmissionCounts(
          tenantId,
          token
        );

        if (response?.weekly) {
          const weeklyData = response.weekly;
          const assignmentChange = weeklyData.assignments.change;
          // const submissionChange = weeklyData.submissions.change;
          const statusBreakdown = weeklyData.submissions.status_breakdown;

          const formatChange = (change: number): string => {
            if (change === 0) return "0%";
            const arrow = change > 0 ? "↑ " : "↓ ";
            return change > 0 ? `${arrow}+${change}%` : `${arrow}${change}%`;
          };

          const getTrend = (change: number): "up" | "dwn" | "same" => {
            if (change > 0) return "up";
            if (change < 0) return "dwn";
            return "same";
          };

          const getColors = (change: number) => {
            if (change > 0) return { textColor: "#05aa4b", bgColor: "#eaf5e8" };
            if (change < 0) return { textColor: "#ff2728", bgColor: "#ffeaee" };
            return { textColor: "#6b7280", bgColor: "#f3f4f6" };
          };

          const newStats: Stat[] = [
            {
              label: "Total Assignments",
              value: weeklyData.assignments.count.toString(),
              change: formatChange(assignmentChange),
              trend: getTrend(assignmentChange),
              description: "From Last Week",
              ...getColors(assignmentChange),
            },
            {
              label: "Approved",
              value: statusBreakdown.Approved?.count.toString() || "0",
              change: formatChange(
                statusBreakdown.Approved?.percentage_change || 0
              ),
              trend: getTrend(statusBreakdown.Approved?.percentage_change || 0),
              description: "From Last Week",
              ...getColors(statusBreakdown.Approved?.percentage_change || 0),
            },
            {
              label: "Pending Review",
              value: statusBreakdown["Pending review"]?.count.toString() || "0",
              change: formatChange(
                statusBreakdown["Pending review"]?.percentage_change || 0
              ),
              trend: getTrend(
                statusBreakdown["Pending review"]?.percentage_change || 0
              ),
              description: "From Last Week",
              ...getColors(
                statusBreakdown["Pending review"]?.percentage_change || 0
              ),
            },
            {
              label: "Feedback Provided",
              value:
                statusBreakdown["Feedback provided"]?.count.toString() || "0",
              change: formatChange(
                statusBreakdown["Feedback provided"]?.percentage_change || 0
              ),
              trend: getTrend(
                statusBreakdown["Feedback provided"]?.percentage_change || 0
              ),
              description: "From Last Week",
              ...getColors(
                statusBreakdown["Feedback provided"]?.percentage_change || 0
              ),
            },
          ];

          setStats(newStats);
        }
      } catch (error) {
        // Error fetching weekly stats
        // Fallback to default stats on error
        setStats([
          {
            label: "Total Assignments",
            value: "0",
            change: "0%",
            trend: "same",
            description: "From Last Week",
            textColor: "#6b7280",
            bgColor: "#f3f4f6",
          },
          {
            label: "Approved",
            value: "0",
            change: "0%",
            trend: "same",
            description: "From Last Week",
            textColor: "#6b7280",
            bgColor: "#f3f4f6",
          },
          {
            label: "Pending Review",
            value: "0",
            change: "0%",
            trend: "same",
            description: "From Last Week",
            textColor: "#6b7280",
            bgColor: "#f3f4f6",
          },
          {
            label: "Feedback Provided",
            value: "0",
            change: "0%",
            trend: "same",
            description: "From Last Week",
            textColor: "#6b7280",
            bgColor: "#f3f4f6",
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchWeeklyStats();
  }, []);

  if (loading) {
    return (
      <div data-cy="stats-week" className="animate-pulse">
        <div className="h-32 bg-gray-200 rounded" />
      </div>
    );
  }

  return (
    <div data-cy="stats-week">
      <TrainerStatusCard
        stats={stats}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />
    </div>
  );
}
