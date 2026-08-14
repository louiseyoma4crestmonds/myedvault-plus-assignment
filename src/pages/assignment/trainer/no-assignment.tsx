import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import PlusIcon from "@/atoms/PlusIcon";
import NewTrainerLayout from "@/layouts/NewTrainerLayout";
import BreadCrum from "@/molecules/BreadCrum/BreadCrum";
import NoCourse from "@/organisms/NoCourse";
import { TO_CREATE_ASSIGNMENT_URL } from "@/constants/trainerRoutes";

export default function noAssignmentPage(): JSX.Element {
  return (
    <NewTrainerLayout>
      <BreadCrum items={[{ label: "Assignment" }]} />

      <NoCourse
        title="Get started by creating an assignment"
        description="You have no assignments created. Click the button below to create one."
        button={
          <div
            data-cy="create-assignment"
            className="rounded bg-[#4856dd] flex flex-row items-center justify-center py-[14px] px-8 gap-2 text-base text-white cursor-pointer"
          >
            <PlusIcon />
            <ButtonWithoutFillColor
              href={TO_CREATE_ASSIGNMENT_URL}
              label="Create Assignment"
              imageSrc="/icons/sasplus.svg"
            />
          </div>
        }
      />
    </NewTrainerLayout>
  );
}
