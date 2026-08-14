import Router, { useRouter } from "next/router";
import Head from "next/head";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import CourseOverviewBackground from "src/Candidate/organisms/CourseLibraryComponents/CourseOverviewBackground";

function CourseOverview(): JSX.Element {
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin-portal/onboarding/sign-in");
    }
  });

  useEffect(() => {
    if (window.Tawk_API) {
      window.Tawk_API.hideWidget();
    }
    localStorage.setItem("candidateStage", "intro");
  }, []);
  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);

    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  if (status === "unauthenticated" && session === null) {
    Router.replace("/");
  } else if (status === "authenticated") {
    return (
      <>
        <Head>
          <title>Course Overview | Myedvaults</title>
          <meta
            name="description"
            content="MyEdvault is an all-in-one SaaS training platform for hosting online courses and e-learning services. Simplify training with one integrated solution"
          />
          <meta
            name="keywords"
            content="SaaS training platform, MyEdvault,online training, schools, e-learning, online courses, manage courses, track learning progress, learning"
          />
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        <CourseOverviewBackground
          UserData={session?.user.user.token.token.userData.data[0]}
          isMobile={isMobile}
        />
      </>
    );
  }
  return (
    <div className="flex w-full h-screen justify-center items-center">
      <LoadingState />
    </div>
  );
}

export default CourseOverview;
