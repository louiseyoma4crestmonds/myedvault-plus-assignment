import { useEffect, useState } from "react";
import { useScreenSize } from "@/hooks/screenSize";
import { useRouter } from "next/router";
import { T0_CREATE_COURSE_URL } from "@/constants/trainerRoutes";
import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import EditAssignmnetForm from "@/organisms/EditAssignmnetForm";
import NewTrainerLayout from "@/layouts/NewTrainerLayout";
import BreadCrum from "@/molecules/BreadCrum";
import LeaveAssignmentToCourseManagerConfirmation from "@/molecules/LeaveAssignmentToCourseManagerConfirmation";
import SuccessModal from "@/molecules/SuccessModal/SuccessModal";
import TickIcon from "@/atoms/TickIcon";
import { getSpecificAssignment } from "@/services/apiCalls/assignment";

interface FileDetails {
  file_name?: string;
  file_extension?: string;
  file_url?: string;
  file_size?: number;
  size_display?: string;
  // For backward compatibility with the form
  url?: string;
  name?: string;
  size?: string;
  type?: string;
  origin?: string;
  extension?: string;
  uploaded_at?: string;
}

interface AssignmentDetailsData {
  id?: number;
  course?: string;
  course_id?: number;
  status?: string;
  title?: string;
  description?: string;
  deadline_date?: string;
  upload_file?: FileDetails;
  submission_count?: number;
  total_assignments_for_course?: number;
  submission_status_name?: string;
  is_overdue?: boolean;
  created_at?: string;
  tenant?: number;
}

interface ApiResponse {
  assignment: AssignmentDetailsData;
  submissions: {
    [key: string]: any[];
  };
}

export default function EditAssignment(): JSX.Element {
  const [showLeaveAssignmentModal, setShowLeaveAssignmentModal] =
    useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [assignment, setAssignment] = useState<AssignmentDetailsData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const { isMobile } = useScreenSize();

  const router = useRouter();
  const { id } = router.query;

  // Fetch assignment data
  useEffect(() => {
    const fetchAssignment = async () => {
      try {
        const token = sessionStorage.getItem("token") || "";
        const assignmentId = Number(id);

        if (!token || Number.isNaN(assignmentId)) {
          throw new Error("Invalid assignment ID or missing token");
        }

        const response = await getSpecificAssignment(assignmentId, token);
        // console.log("Edit Assignment API Response:", response);

        // Handle the actual API response structure
        const apiData: ApiResponse = response?.data || response;

        if (apiData && apiData.assignment) {
          // console.log("Setting assignment data for edit:", apiData.assignment);
          setAssignment(apiData.assignment);
        }
      } catch (error) {
        // Consider adding error handling here (e.g., toast notification)
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchAssignment();
  }, [id]);

  // Handle success modal and delayed redirect
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (showSuccessModal && !isRedirecting) {
      timer = setTimeout(() => {
        setIsRedirecting(true);
        setShowSuccessModal(false);
        if (assignment?.id) {
          router.push(`/assignment/trainer/assignment-detail/${assignment.id}`);
        }
      }, 2000);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [showSuccessModal, isRedirecting, router, assignment]);

  const handleSave = () => {
    setShowSuccessModal(true);
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    // Redirect immediately if user manually closes the modal
    if (!isRedirecting && assignment?.id) {
      setIsRedirecting(true);
      router.push(`/assignment/trainer/assignment-detail/${assignment.id}`);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!assignment) return <div>Assignment not found</div>;

  const truncateLabel = (label: string, max = 5) =>
    label.length > max ? label.slice(0, max) + "..." : label;

  const breadCrumbItems = [
    {
      label: isMobile ? truncateLabel("Assignment") : "Assignment",
      href: "/assignment/trainer/assignment-overview",
    },
    {
      // Truncate only for mobile
      label: isMobile
        ? truncateLabel(assignment.title || "Assignment")
        : assignment.title || "Assignment",
      href: `/assignment/trainer/assignment-detail/${assignment.id || ""}`,
    },
    // Last item always full label
    { label: `Edit ${assignment.title || "Assignment"}` },
  ];

  return (
    <NewTrainerLayout>
      <BreadCrum items={breadCrumbItems} />

      <div className="overflow-y-auto max-h-[calc(100vh-11rem)] sm:max-h-[calc(100vh-8rem)]">
        <div className="sm:m-2">
          <div className="relative sm:items-center sm:justify-between text-left text-[20px] text-[#3c3c3c] m-4">
            <AssignmentPageTitle
              title={assignment.title || "Edit Assignment"}
              className="relative text-2xl"
            />
          </div>

          <EditAssignmnetForm
            initialData={
              assignment &&
              assignment.title &&
              assignment.course &&
              assignment.description
                ? {
                    id: assignment.id || 0,
                    course: assignment.course,
                    title: assignment.title,
                    description: assignment.description,
                    deadline_date: assignment.deadline_date || "",
                    upload_file:
                      assignment.upload_file && assignment.upload_file.file_url
                        ? {
                            url: assignment.upload_file.file_url,
                            name: assignment.upload_file.file_name || "",
                            size: String(
                              assignment.upload_file.file_size || ""
                            ),
                            size_display:
                              assignment.upload_file.size_display || "",
                            type: assignment.upload_file.file_extension || "",
                            origin: "",
                            uploaded_at: "",
                          }
                        : undefined,
                  }
                : undefined
            }
            onSave={handleSave}
            onShowLeaveAssignmentModal={() => setShowLeaveAssignmentModal(true)}
          />
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <SuccessModal
          icon={<TickIcon />}
          message="Saved Successfully"
          onClose={handleModalClose}
        />
      )}

      {/* Leave Assignment Modal */}
      {showLeaveAssignmentModal && (
        <LeaveAssignmentToCourseManagerConfirmation
          heading={["You're leaving the", "Assignment feature"]}
          description={[
            "Go ahead and create a course.",
            "You will be able to add assignments once it's ready",
          ]}
          iconSrc="/icons/info-circle.svg"
          closeIconSrc="/icons/x.svg"
          cancelButton={{
            label: "Cancel",
          }}
          confirmButton={{
            label: "Go to Course Manager",
            href: T0_CREATE_COURSE_URL,
          }}
          onClose={() => setShowLeaveAssignmentModal(false)}
        />
      )}
    </NewTrainerLayout>
  );
}
