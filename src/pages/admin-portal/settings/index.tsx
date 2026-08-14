import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { getUserByEmail } from "src/pages/api/user";
import Router from "next/router";

function Settings(): JSX.Element {
  const { status, data: session } = useSession();
  const token =
    session?.user?.user?.token?.token?.userData?.data[0]?.token ?? "";
  const email =
    session?.user?.user?.token?.token?.userData?.data[0]?.user?.email ?? "";
  const [userInformation, setUserInformation] = useState<any>([]);

  useEffect(() => {
    if (token && email) {
      getUserByEmail(token, email).then((res: any) => {
        setUserInformation(res.data.data);
      });
    }
  }, [token, email]);

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/sign-in");
    }
    if (
      userInformation.is_tenant_admin === false &&
      userInformation.is_root_account === false
    ) {
      Router.replace({ pathname: "/profile" });
    }
    if (status === "authenticated" && userInformation.is_tenant_admin) {
      Router.replace({
        pathname: "/admin-portal/settings/billing-&-subscription",
      });
    }

    if (status === "authenticated" && userInformation.is_root_account) {
      Router.replace({
        pathname: "/admin-portal/settings/billing-&-subscription",
      });
    }
  }, [status, userInformation]);

  return <div />;
}

export default Settings;
