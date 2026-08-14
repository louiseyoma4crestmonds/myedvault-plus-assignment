import NewTrainerLayout from "@/layouts/NewTrainerLayout";
import BreadCrum from "@/molecules/BreadCrum";

export default function testing(): JSX.Element {
  return (
    <NewTrainerLayout>
      <BreadCrum items={[{ label: "Dashboard" }]} />

      <div className="overflow-y-auto max-h-[calc(100vh - 11rem)] sm:max-h-[calc(100vh - 8rem)]">
        <div className="relative bg-white rounded-lg text-center text-[32px] text-[#262626] pt-[10vh] pb-[10vh] px-[5vw] mt-4 mb-8 mx-4 sm:mt-8 sm:mb-12 sm:mx-8 sm:pt-[257px] sm:pb-[257px] sm:pl-[172px] sm:pr-[172px]">
          <h1>DASHBOARD</h1>
        </div>
      </div>
    </NewTrainerLayout>
  );
}
