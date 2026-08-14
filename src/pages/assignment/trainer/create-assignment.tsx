import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import AssignmentForm from "@/organisms/AssignmentForm";
import LeaveAssignmentToCourseManagerConfirmation from "@/molecules/LeaveAssignmentToCourseManagerConfirmation";
import SuccessModal from "@/molecules/SuccessModal/SuccessModal";
import NewTrainerLayout from "@/layouts/NewTrainerLayout";
import BreadCrum from "@/molecules/BreadCrum/BreadCrum";
import TickIcon from "@/atoms/TickIcon";
import { T0_CREATE_COURSE_URL } from "@/constants/trainerRoutes";
import { getTrainerCourseAssignmentStatus } from "../../../services/apiCalls/assignment";

export default function CreateAssignmentPage(): JSX.Element {
  const [formKey, setFormKey] = useState(0);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [shouldResetForm, setShouldResetForm] = useState(false);
  const [showLeaveAssignmentModal, setShowLeaveAssignmentModal] =
    useState(false);

  const router = useRouter();

  useEffect(() => {
    if (showSuccessModal) {
      const timer = setTimeout(() => {
        setShowSuccessModal(false);
        if (shouldResetForm) {
          setShouldResetForm(false);
          setFormKey((prev) => prev + 1);
        } else {
          router.push("/assignment/trainer/assignment-overview");
        }
      }, 1020);

      return () => clearTimeout(timer);
    }
    return undefined;
  }, [showSuccessModal, shouldResetForm, router]);

  const handleSaveAndAddAnother = () => {
    setShowSuccessModal(true);
    setShouldResetForm(true);
  };

  const handleAssignmentBreadcrumbClick = async () => {
    try {
      const token = sessionStorage.getItem("token") || "";
      if (!token) throw new Error("Missing authentication token");

      const { has_assignments: hasAssignments } =
        await getTrainerCourseAssignmentStatus(token);

      if (hasAssignments) {
        router.push("/assignment/trainer/assignment-overview");
      } else {
        router.push("/assignment/trainer/no-assignment");
      }
    } catch (error) {
      router.push("/assignment/trainer/no-assignment");
    }
  };

  return (
    <NewTrainerLayout>
      <BreadCrum
        items={[
          {
            label: "Assignment",
            href: "#",
            onClick: handleAssignmentBreadcrumbClick,
          },
          { label: "Create Assignment" },
        ]}
      />

      {showSuccessModal && (
        <SuccessModal
          icon={<TickIcon />}
          message="Saved Successfully"
          onClose={() => setShowSuccessModal(false)}
        />
      )}

      {showLeaveAssignmentModal && (
        <LeaveAssignmentToCourseManagerConfirmation
          heading={["You’re leaving the", "Assignment feature"]}
          description={[
            "Go ahead and create a course.",
            "You will be able to add assignments once it’s ready",
          ]}
          iconSrc="/icons/black-info-circle.svg"
          closeIconSrc="/icons/x.svg"
          cancelButton={{ label: "Cancel" }}
          confirmButton={{
            label: "Go to Course Manager",
            href: T0_CREATE_COURSE_URL,
          }}
          onClose={() => setShowLeaveAssignmentModal(false)}
        />
      )}

      <div className="overflow-y-auto overflow-x-hidden max-h-[calc(100vh-11rem)] sm:max-h-[calc(100vh-8rem)]">
        <AssignmentPageTitle
          title="Create Assignment"
          className="w-full sm:w-auto relative text-[18px] sm:text-[24px] inline-block text-[#262626] text-left ml-4 sm:ml-8 mt-4 mb-4 mr-4"
        />

        <AssignmentForm
          key={formKey}
          onSave={() => setShowSuccessModal(true)}
          onSaveAndAddAnother={handleSaveAndAddAnother}
          onShowLeaveAssignmentModal={() => setShowLeaveAssignmentModal(true)}
        />
      </div>
    </NewTrainerLayout>
  );
}
