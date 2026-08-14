import { useEffect, useState } from "react";
import { Chart } from "react-chartjs-2";
import { getTenantSubmissionStatusCounts } from "../../services/apiCalls/assignment";
import styles from "./OverAllStatusChart.module.css";

type ChartSize = { width: number; height: number };

export default function OverallStatusChart({ size }: { size: ChartSize }) {
  const [notStarted, setNotStarted] = useState<number>(0);
  const [overdue, setOverdue] = useState<number>(0);
  const [submitted, setSubmitted] = useState<number>(0);
  const [approved, setApproved] = useState<number>(0);

  useEffect(() => {
    const fetchOverall = async () => {
      try {
        const token = sessionStorage.getItem("token") || "";
        const tenantIdStr = sessionStorage.getItem("tenant_id") || "";
        const tenantId = parseInt(tenantIdStr, 10);

        if (!token || Number.isNaN(tenantId)) return;

        const response = await getTenantSubmissionStatusCounts(tenantId, token);
        if (!response) return;

        // Extract values directly from API
        const totalSubmissions = Number(response.total_submissions) || 0;
        const overdueAssignment = Number(response.assignments_overdue) || 0;
        const notStartedResp = Number(response.submissions?.not_started) || 0;
        const approvedResp = Number(response.submissions?.approved) || 0;

        // Set state
        setSubmitted(totalSubmissions);
        setOverdue(overdueAssignment); // ✅ use API value, no override
        setNotStarted(notStartedResp);
        setApproved(approvedResp);
      } catch {
        // Optionally handle error
      }
    };

    fetchOverall();
  }, []);

  const data = {
    labels: [
      "Not Started (NB)",
      "Overdue (O)",
      "Submitted (S)",
      "Approved (A)",
    ],
    datasets: [
      {
        data: [notStarted, overdue, submitted, approved],
        backgroundColor: [
          "#E5E7EB", // Not Started
          "#F97316", // Overdue
          "#6366F1", // Submitted
          "#10B981", // Approved
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
    maintainAspectRatio: false,
    responsive: true,
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.header}>Overall Assignment Status</h3>

      <div className={styles.chartWrapper}>
        <Chart
          type="pie"
          data={data}
          options={options}
          height={size.height}
          width={size.width}
        />
      </div>

      <div className={styles.legendGrid}>
        <div className={styles.legendItem}>
          <div
            className={`${styles.legendColor} ${styles.legendColorSubmitted}`}
          />
          <span className={styles.legendText}>
            Submitted (S) -{" "}
            <strong className={styles.legendTextStrong}>{submitted}</strong>
          </span>
        </div>
        <div className={styles.legendItem}>
          <div
            className={`${styles.legendColor} ${styles.legendColorOverdue}`}
          />
          <span className={styles.legendText}>
            Overdue (O) -{" "}
            <strong className={styles.legendTextStrong}>{overdue}</strong>
          </span>
        </div>
        <div className={styles.legendItem}>
          <div
            className={`${styles.legendColor} ${styles.legendColorNotStarted}`}
          />
          <span className={styles.legendText}>
            Not Started (NB) -{" "}
            <strong className={styles.legendTextStrong}>{notStarted}</strong>
          </span>
        </div>
        <div className={styles.legendItem}>
          <div
            className={`${styles.legendColor} ${styles.legendColorApproved}`}
          />
          <span className={styles.legendText}>
            Approved (A) -{" "}
            <strong className={styles.legendTextStrong}>{approved}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
