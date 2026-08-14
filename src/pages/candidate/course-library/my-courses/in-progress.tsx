import Router, { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import InprogressCoursesBackground from "src/Candidate/organisms/CourseLibraryComponents/InprogressCoursesBackground";

function LearningJourney(): JSX.Element {
  const router = useRouter();
  const { data: session, status } = useSession();
  // const [showRetry] = useState(router.query?.showRetry?.toString() || "false");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin-portal/onboarding/sign-in");
    }
  });

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  useEffect(() => {
    if (window.Tawk_API) {
      window.Tawk_API.hideWidget();
    }
    setIsMobile(window.innerWidth <= 768);

    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("candidateStage", "intro");
  }, []);

  if (status === "unauthenticated" && session === null) {
    Router.replace("/");
  } else if (status === "authenticated") {
    return (
      <AppLayout
        userData={session?.user.user.token.token.userData}
        pageTitle="Learning Journey"
        title="Courses In Progress"
      >
        <InprogressCoursesBackground
          UserData={session?.user.user.token.token.userData.data[0]}
          isMobile={isMobile}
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
