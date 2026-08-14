import styles from "./DetailStatus.module.css";

interface DetailStatusProps {
  status: string;
}

export default function DetailStatus({
  status,
}: DetailStatusProps): JSX.Element {
  // Define status styling based on status value
  const getStatusStyles = (statusValue: string) => {
    const normalizedStatus = statusValue.toLowerCase();

    switch (normalizedStatus) {
      case "new":
      case "not started":
        return {
          bgColor: "bg-blue-50",
          textColor: "text-blue-600",
        };
      case "pending":
      case "submitted":
        return {
          bgColor: "bg-yellow-50",
          textColor: "text-yellow-600",
        };
      case "approved":
      case "completed":
        return {
          bgColor: "bg-green-50",
          textColor: "text-green-600",
        };
      case "feedback provided":
      case "needs revision":
        return {
          bgColor: "bg-red-50",
          textColor: "text-red-800",
        };
      case "overdue":
        return {
          bgColor: "bg-red-50",
          textColor: "text-red-600",
        };
      default:
        return {
          bgColor: "bg-gray-50",
          textColor: "text-gray-600",
        };
    }
  };

  const { bgColor, textColor } = getStatusStyles(status);

  return (
    <div className={`${styles.style1} ${bgColor}`}>
      <div className={`${styles.style2} ${textColor}`}>{status}</div>
    </div>
  );
}
