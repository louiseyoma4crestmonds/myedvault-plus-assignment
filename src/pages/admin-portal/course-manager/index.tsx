import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Router from "next/router";
import Backdrop from "@/admin/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import { getSessionDetails, getUserByEmail } from "src/pages/api/user";

function CourseManager(): JSX.Element {
  const { status } = useSession();
  const [userInformation, setUserInformation] = useState<any>([]);

  useEffect(() => {
    getSessionDetails().then((response: any) => {
      // setUserInformation(response?.user.user.token.token.userData.data[0].user);
      getUserByEmail(
        response?.user.user.token.token.userData.data[0].token,
        response?.user.user.token.token.userData.data[0].user.email
      ).then((res: any) => {
        setUserInformation(res.data.data);
      });
    });
  }, []);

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
        pathname: "/admin-portal/course-manager/all-courses",
      });
    }

    if (status === "authenticated" && userInformation.is_root_account) {
      Router.replace({
        pathname: "/admin-portal/course-manager/all-courses",
      });
    }
  }, [status, userInformation]);

  return (
    <Backdrop>
      <LoadingState />
    </Backdrop>
  );
}

export default CourseManager;
