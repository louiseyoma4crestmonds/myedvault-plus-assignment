import Router from "next/router";
import Script from "next/script";
import { useSession } from "next-auth/react";
import SignInAdminBackground from "@/admin/molecules/SignInAdminBackground";
import { useEffect } from "react";
import { revokeToken } from "src/pages/api/user";
import { destroyCookie } from "nookies";
import { tawkLink } from "src/services/connection";
import HomeHeader from "src/pages/seoComponent";

function SignInAdmin(): JSX.Element {
  const { status, data: session } = useSession();

  useEffect(() => {
    if (window.Tawk_API) {
      window.Tawk_API.hideWidget();
    }
  }, []);

  useEffect(() => {
    if (status === "authenticated") {
      // localStorage.clear();

      //  console.log("TESTIONG SESSION",session.user.user.token.token.userData.data[0].user.is_tenant_admin)
      if (session.user.user.token.token.userData.data[0].user.is_tenant_admin) {
        Router.replace("/admin-portal/course-library/all-courses");
      } else {
        Router.replace("/candidate/course-library/my-courses/all-courses");
      }
    }
  }, [status]);

  if (status === "unauthenticated") {
    revokeToken(localStorage.getItem("userEmail"));
    // signOut({ redirect: false, callbackUrl: "/logout" });
    destroyCookie(null, "csrftoken");
    destroyCookie(null, "__Secure-next-auth.callback-url");
    destroyCookie(null, "consentPolicy");
    destroyCookie(null, "__Host-next-auth.csrf-token");
    destroyCookie(null, "next-auth.session-token");
    localStorage.clear();
    sessionStorage.clear();

    return (
      <>
        <HomeHeader title="Sign in" />
        <div>
          <Script strategy="lazyOnload" src={tawkLink} />
          <SignInAdminBackground />
        </div>
      </>
    );
  }
  return (
    <div className="flex place-content-center h-screen">
      <div className="self-center">Loading...</div>
    </div>
  );
}

export default SignInAdmin;
