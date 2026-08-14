import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import AssignmentDetails from "@/molecules/AssignmentDetails";
import { useRouter } from "next/router";
import { useScreenSize } from "@/hooks/screenSize";
import { AssignmentDetailProps } from "./AssignmentDetail.types";
import styles from "./AssignmentDetail.module.css";

export default function AssignmentDetail({
  onDeleteClick,
  assignment,
}: AssignmentDetailProps): JSX.Element {
  const router = useRouter();
  const { id } = router.query;
  const assignmentId = id || assignment?.id;
  const { isMobile } = useScreenSize();

  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        <div className={styles.style3}>
          <AssignmentPageTitle
            title="Assignment Details"
            className={styles.style4}
          />
          <div className={styles.style5}>
            <ButtonWithoutFillColor
              dataCy="edit-assignment-btn"
              label={isMobile ? "" : "Edit"}
              imageSrc="/icons/edit-2.svg"
              imageAlt="Edit icon"
              imageWidth={16}
              imageHeight={16}
              className={styles.style6}
              href={`/assignment/trainer/edit-assignment/${assignmentId}`}
            />
            <ButtonWithoutFillColor
              dataCy="delete-assignment-btn"
              label={isMobile ? "" : "Delete"}
              imageSrc="/icons/red-trash.svg"
              imageAlt="Delete icon"
              imageWidth={16}
              imageHeight={16}
              className={styles.style7}
              onClick={onDeleteClick}
            />
          </div>
        </div>
      </div>
      <AssignmentDetails assignment={assignment} />
    </div>
  );
}
