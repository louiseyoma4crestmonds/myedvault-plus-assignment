import { useState, useEffect } from "react";
import {
  getLearnerNotStartedAssignment,
  getLearnerPendingReviewAssignment,
  getLearnerFeedbackProvidedAssignment,
  getLearnerApprovedAssignment,
} from "../../services/apiCalls/assignment";
import { StatusFilterChipsProps, StatusChip } from "./StatusFilterChips.types";
import styles from "./StatusFilterChips.module.css";

export default function StatusFilterChips({
  onChipClick = () => {},
  selectedStatus = "not-started",
}: StatusFilterChipsProps): JSX.Element {
  const [chips, setChips] = useState<StatusChip[]>([]);
  const [internalSelectedChip, setInternalSelectedChip] =
    useState(selectedStatus);

  // Update internal state when selectedStatus prop changes
  useEffect(() => {
    setInternalSelectedChip(selectedStatus);
  }, [selectedStatus]);

  useEffect(() => {
    const fetchCountsAndAssignments = async () => {
      const token = sessionStorage.getItem("token");
      if (!token) return;

      const [
        notStartedRes,
        pendingReviewRes,
        feedbackProvidedRes,
        approvedRes,
      ] = await Promise.all([
        getLearnerNotStartedAssignment(token),
        getLearnerPendingReviewAssignment(token),
        getLearnerFeedbackProvidedAssignment(token),
        getLearnerApprovedAssignment(token),
      ]);

      const chipData: StatusChip[] = [
        {
          id: "not-started",
          label: "Not Started",
          count: notStartedRes?.total ?? 0,
          assignments: notStartedRes?.assignments ?? [],
          isDefault: true,
        },
        {
          id: "pending-review",
          label: "Pending Review",
          count: pendingReviewRes?.total ?? 0,
          assignments: pendingReviewRes?.assignments ?? [],
        },
        {
          id: "feedback-provided",
          label: "Feedback Provided",
          dataCy: "feedback-provided",
          count: feedbackProvidedRes?.total ?? 0,
          assignments: feedbackProvidedRes?.assignments ?? [],
        },
        {
          id: "approved",
          label: "Approved",
          count: approvedRes?.total ?? 0,
          assignments: approvedRes?.assignments ?? [],
        },
      ];

      setChips(chipData);

      // If no chip is selected yet, use the selectedStatus prop or default to first chip
      if (!internalSelectedChip && chipData.length > 0) {
        const defaultChip =
          chipData.find((chip) => chip.id === selectedStatus) ||
          chipData.find((chip) => chip.isDefault) ||
          chipData[0];
        setInternalSelectedChip(defaultChip.id);
        onChipClick(defaultChip.id, defaultChip.assignments);
      }
    };

    fetchCountsAndAssignments();
  }, [onChipClick, internalSelectedChip, selectedStatus]); // Include required dependencies

  const handleChipClick = (chipId: string) => {
    setInternalSelectedChip(chipId);
    const selectedChip = chips.find((chip) => chip.id === chipId);
    if (selectedChip) {
      onChipClick(chipId, selectedChip.assignments);
    }
  };

  return (
    <div className={styles.container}>
      {chips.map((chip) => {
        const isSelected = chip.id === internalSelectedChip;
        return (
          <div
            key={chip.id}
            data-cy={chip.dataCy}
            className={`${styles.chip} ${isSelected ? styles.chipSelected : styles.chipDefault}`}
            onClick={() => handleChipClick(chip.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handleChipClick(chip.id);
              }
            }}
            role="button"
            tabIndex={0}
          >
            <div
              className={`${styles.chipText} ${isSelected ? styles.chipTextSelected : styles.chipTextDefault}`}
            >
              {chip.label} ({chip.count})
            </div>
          </div>
        );
      })}
    </div>
  );
}
