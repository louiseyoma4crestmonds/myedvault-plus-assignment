import Router from "next/router";
import { signOut } from "next-auth/react";
import { destroyCookie } from "nookies";

import { revokeToken } from "./api/user";

function Logout() {
  // const { data: session } = useSession();

  if (process.browser) {
    revokeToken(localStorage.getItem("userEmail"));
    signOut({ redirect: false, callbackUrl: "/logout" });
    destroyCookie(null, "csrftoken");
    destroyCookie(null, "__Secure-next-auth.callback-url");
    destroyCookie(null, "consentPolicy");
    destroyCookie(null, "__Host-next-auth.csrf-token");
    destroyCookie(null, "next-auth.session-token");
    localStorage.clear();
    sessionStorage.clear();
    Router.replace("/");
  }
}
export default Logout;
