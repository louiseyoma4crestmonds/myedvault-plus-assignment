import { useSession } from "next-auth/react";
import Head from "next/head";
import Router, { useRouter } from "next/router";
import { useEffect, useState } from "react";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import QuizIntroPageBackground from "src/Candidate/organisms/CourseLibraryComponents/QuizIntroPageBackground";

function QuizIntroPage(): JSX.Element {
  const router = useRouter();
  const { data: session, status } = useSession();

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

    // getCourseById4CourseLibrary(

    // )
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin-portal/onboarding/sign-in");
    }
  });

  if (status === "unauthenticated" && session === null) {
    Router.replace("/admin-portal/onboarding/sign-in");
  } else if (status === "authenticated") {
    return (
      <>
        <Head>
          <title>Quiz Intro Page | Myedvault</title>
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
        <QuizIntroPageBackground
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
export default QuizIntroPage;
