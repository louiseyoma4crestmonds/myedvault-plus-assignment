import Router, { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

import AppLayout from "src/Candidate/layouts/AppLayout";
import LearningJourneyBoard from "src/Candidate/molecules/LearningJourneyBoard";
import LoadingState from "@/sharedComponents/atoms/LoadingState";

function LearningJourney(): JSX.Element {
  const router = useRouter();
  const { data: session, status } = useSession();
  // const JourneyPhase: string = router.query.currentJourney + "" || "";

  const [showRetry] = useState(router.query?.showRetry?.toString() || "false");

  // console.log("HHHHHHHH",status,)
  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin-portal/onboarding/sign-in");
    }
  });

  useEffect(() => {
    localStorage.setItem("candidateStage", "intro");
  }, []);

  if (status === "unauthenticated" && session === null) {
    Router.replace("/");
  } else if (status === "authenticated") {
    return (
      <AppLayout
        userData={session?.user?.user?.token?.token.userData}
        pageTitle="Learning Journey"
      >
        <LearningJourneyBoard
          UserData={session?.user.user.token.token.userData.data[0]}
          showRetry={showRetry}
        />
      </AppLayout>
    );
  }
  return (
    <div className="flex w-full h-screen justify-center items-center">
      <LoadingState />
    </div>
  );
}

export default LearningJourney;
