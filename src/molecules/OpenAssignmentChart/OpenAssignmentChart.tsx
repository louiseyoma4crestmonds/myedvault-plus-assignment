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
import styles from "./OpenAssignmentChart.module.css";
import { OpenAssignmentsChartProps } from "./OpenAssignmentChart.types";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  PieController,
  DoughnutController,
  CategoryScale,
  LinearScale
);

export default function OpenAssignmentsChart({
  data,
  options,
}: OpenAssignmentsChartProps) {
  // Calculate total assignments for center label
  const totalAssignments = data.datasets[0].data.reduce(
    (a: number, b: number) => a + b,
    0
  );

  return (
    <div className={styles.container}>
      <h3 className={styles.header}>Open Assignments</h3>

      {/* Doughnut chart */}
      <div className={styles.chartWrapper}>
        <Doughnut data={data} options={options} height={80} width={80} />
        <div className={styles.centerLabel}>{totalAssignments}</div>
      </div>

      {/* Legend */}
      <div className={styles.legendContainer}>
        <div className={styles.legendItem}>
          <div className={`${styles.legendColor} ${styles.legendColorNew}`} />
          <span className={styles.legendText}>
            New (X)-{" "}
            <strong className={styles.legendTextStrong}>
              {data.datasets[0].data[0]}
            </strong>
          </span>
        </div>
        <div className={styles.legendItem}>
          <div
            className={`${styles.legendColor} ${styles.legendColorPending}`}
          />
          <span className={styles.legendText}>
            Pending (R)-{" "}
            <strong className={styles.legendTextStrong}>
              {data.datasets[0].data[1]}
            </strong>
          </span>
        </div>
        <div className={styles.legendItem}>
          <div
            className={`${styles.legendColor} ${styles.legendColorNotSubmitted}`}
          />
          <span className={styles.legendText}>
            Not Submitted (RS)-{" "}
            <strong className={styles.legendTextStrong}>
              {data.datasets[0].data[2]}
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
}
