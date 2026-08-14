import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import NewTrainerLayout from "@/layouts/NewTrainerLayout";
import BreadCrum from "@/molecules/BreadCrum";
import ListCourse from "@/organisms/ListCourse";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { getCourseAssignments } from "../../../../services/apiCalls/assignment";

interface Assignment {
  id: number;
  title: string;
  description: string;
  deadline_date: string;
  status: string;
  is_overdue: boolean;
  created_at: string;
  course: string;
  submission_count: number;
  total_assignments_for_course: number;
  upload_file: string | null;
}

export default function SpecificCourse(): JSX.Element {
  const router = useRouter();
  const { id: courseId } = router.query;
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!router.isReady) return;

    const token = sessionStorage.getItem("token");

    if (!token) {
      setError("Authentication required");
      setLoading(false);
      return;
    }

    if (!courseId || Array.isArray(courseId)) {
      setError("Invalid course ID");
      setLoading(false);
      return;
    }

    const numericCourseId = Number(courseId);
    if (Number.isNaN(numericCourseId)) {
      setError("Course ID must be a number");
      setLoading(false);
      return;
    }

    const fetchAssignments = async () => {
      try {
        const response = await getCourseAssignments(numericCourseId, token);
        if (response?.success) {
          setAssignments(response.assignments || []);
        } else {
          setError(response?.detail || "No assignments found");
        }
      } catch (err) {
        setError("Failed to load assignments");
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, [router.isReady, courseId]);

  if (!router.isReady || loading) {
    return (
      <NewTrainerLayout>
        <div className="flex justify-center items-center h-full">
          Loading assignments...
        </div>
      </NewTrainerLayout>
    );
  }

  if (error) {
    return (
      <NewTrainerLayout>
        <div className="flex justify-center items-center h-full text-red-500">
          {error}
        </div>
      </NewTrainerLayout>
    );
  }

  return (
    <NewTrainerLayout>
      <BreadCrum
        items={[
          {
            label: "Assignment",
            href: "/assignment/trainer/assignment-overview",
          },
          { label: assignments[0]?.course || "Course" },
        ]}
      />

      <div className="overflow-y-auto max-h-[calc(100vh-11rem)] sm:max-h-[calc(100vh-8rem)]">
        <div className="sm:m-2">
          <div className="relative sm:items-center sm:justify-between text-left text-[20px] text-[#3c3c3c] m-4">
            <AssignmentPageTitle
              title={assignments[0]?.course || "Course"}
              className="relative text-2xl"
            />
            <ListCourse assignments={assignments} />
          </div>
        </div>
      </div>
    </NewTrainerLayout>
  );
}
