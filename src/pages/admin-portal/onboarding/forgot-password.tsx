import Router from "next/router";
import { useSession } from "next-auth/react";
import Script from "next/script";

import ForgotPasswordAdminBackground from "@/admin/molecules/ForgotPasswordAdminBackground";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import HomeHeader from "src/pages/seoComponent";
import { tawkLink } from "src/services/connection";

function ForgotPasswordAdmin(): JSX.Element {
  const { status } = useSession();
  // const router = useRouter();

  // console.log("status", status);

  if (status === "authenticated") {
    Router.replace(
      {
        pathname: "/admin-portal/course-manager/all-courses",
      },
      "/admin-portal/course-manager/all-courses"
    );
  } else {
    return (
      <>
        <HomeHeader title="Forgot Password" />
        <div>
          <Script strategy="lazyOnload" src={tawkLink} />
          <ForgotPasswordAdminBackground />
        </div>
      </>
    );
  }
  return (
    <div className="flex place-content-center h-screen">
      <LoadingState />
    </div>
  );
}

export default ForgotPasswordAdmin;
