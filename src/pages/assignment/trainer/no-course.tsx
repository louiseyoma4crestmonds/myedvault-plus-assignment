import Book from "@/atoms/Book";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout/AppLayout";
import BreadCrum from "@/molecules/BreadCrum";
import NoCourse from "@/organisms/NoCourse";
import { T0_CREATE_COURSE_URL } from "@/constants/trainerRoutes";
import { LoginProps } from "@/services/dataTypeDefinition.type";

export default function noCourse(props: LoginProps): JSX.Element {
  return (
    <AppLayout pageTitle="Assignments" userData={props.userData} title="Assignments">
      <BreadCrum items={[{ label: "Assignment" }]} />

      <NoCourse
        title="You do not have any courses created"
        description="You need at least one course before you can create assignments."
        buttonLabel="Go to Course Manager"
        href={T0_CREATE_COURSE_URL}
        image={<Book />}
      />
    </AppLayout>
  );
}
