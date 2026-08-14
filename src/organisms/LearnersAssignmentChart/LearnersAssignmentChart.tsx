import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  PieController,
  DoughnutController,
  CategoryScale,
  LinearScale,
} from "chart.js";
import { useEffect, useState } from "react";
import OpenAssignmentsChart from "@/molecules/OpenAssignmentChart";
import OverallStatusChart from "@/molecules/OverAllStatusChart";
import SubmissionTimelineChart from "@/molecules/SubmissionTimelineChart";
import { getTenantSubmissionStatusCounts } from "../../services/apiCalls/assignment";
import styles from "./LearnersAssignmentChart.module.css";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  PieController,
  DoughnutController,
  CategoryScale,
  LinearScale
);

export default function LearnersAssignmentChart() {
  const sharedSize = { height: 60, width: 60 };
  const [newAssignments, setNewAssignments] = useState<number>(0);
  const [pendingAssignments, setPendingAssignments] = useState<number>(0);
  const [notSubmittedAssignments, setNotSubmittedAssignments] =
    useState<number>(0);

  useEffect(() => {
    const fetchOpenAssignments = async () => {
      try {
        const token = sessionStorage.getItem("token") || "";
        const tenantIdStr = sessionStorage.getItem("tenant_id") || "";
        const tenantId = parseInt(tenantIdStr, 10);

        if (!token || Number.isNaN(tenantId)) return;

        const response = await getTenantSubmissionStatusCounts(tenantId, token);
        if (!response) return;

        // Map API response to chart data
        const notStarted = Number(response.submissions?.not_started) || 0;
        const pendingReview = Number(response.submissions?.pending_review) || 0;
        const withoutSubmissions =
          Number(response.assignments_without_submissions) || 0;

        setNewAssignments(notStarted);
        setPendingAssignments(pendingReview);
        setNotSubmittedAssignments(withoutSubmissions);
      } catch (error) {
        // Error fetching open assignments data
      }
    };

    fetchOpenAssignments();
  }, []);

  const sharedOptions = {
    cutout: "60%",
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: false,
      },
    },
    rotation: -90,
    maintainAspectRatio: false,
    responsive: true,
  };

  const pieChartOptions = { ...sharedOptions };
  delete (pieChartOptions as any).cutout;

  const openAssignmentsData = {
    labels: ["New (X)", "Pending (R)", "Not Submitted (RS)"],
    datasets: [
      {
        data: [newAssignments, pendingAssignments, notSubmittedAssignments],
        backgroundColor: ["#6366F1", "#EC4899", "#E5E7EB"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className={styles.style1}>
      <OpenAssignmentsChart
        data={openAssignmentsData}
        options={sharedOptions}
        size={sharedSize}
      />
      <OverallStatusChart size={sharedSize} />
      <SubmissionTimelineChart />
    </div>
  );
}
