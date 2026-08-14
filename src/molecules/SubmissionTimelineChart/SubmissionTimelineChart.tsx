import { useEffect, useState } from "react";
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
import { Doughnut } from "react-chartjs-2";
import { getTenantSubmissionStatusCounts } from "../../services/apiCalls/assignment";
import styles from "./SubmissionTimelineChart.module.css";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  PieController,
  DoughnutController,
  CategoryScale,
  LinearScale
);

export default function SubmissionTimelineChart() {
  const [onTime, setOnTime] = useState<number>(0);
  const [late, setLate] = useState<number>(0);

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        const token = sessionStorage.getItem("token") || "";
        const tenantIdStr = sessionStorage.getItem("tenant_id") || "";
        const tenantId = parseInt(tenantIdStr, 10);

        if (!token || Number.isNaN(tenantId)) return;

        const response = await getTenantSubmissionStatusCounts(tenantId, token);
        if (!response) return;

        const assignmentsOnTime =
          Number(response.assignments_on_time_submission) || 0;
        const assignmentsOverdue = Number(response.late_submissions) || 0;

        setOnTime(assignmentsOnTime);
        setLate(assignmentsOverdue);
      } catch (error) {
        // Handle error silently
      }
    };

    fetchTimeline();
  }, []);

  const data = {
    labels: ["On-Time (CFS)", "Late (LS)"],
    datasets: [
      {
        data: [onTime, late],
        backgroundColor: [
          "#9333EA", // On-Time
          "#F59E0B", // Late
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: "70%",
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
    maintainAspectRatio: false,
    responsive: true,
  };

  return (
    <div className={styles.submissionTimelinesContainer}>
      <h3 className={styles.submissionTimelinesHeader}>Submission Timelines</h3>
      <div className={styles.submissionTimelinesChartWrapper}>
        <Doughnut data={data} options={options} height={80} width={80} />
      </div>
      <div className={styles.submissionTimelinesLegend}>
        <div className={styles.submissionTimelinesLegendItem}>
          <div
            className={`${styles.submissionTimelinesLegendBadge} bg-purple-600`}
          />
          <span className={styles.submissionTimelinesLegendText}>
            On-Time-Submission (OTS)- <strong>{onTime}</strong>
          </span>
        </div>
        <div className={styles.submissionTimelinesLegendItem}>
          <div
            className={`${styles.submissionTimelinesLegendBadge} bg-yellow-500`}
          />
          <span className={styles.submissionTimelinesLegendText}>
            Late Submissions (LS)- <strong>{late}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
