import Router from "next/router";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import {
  getAllUserGroup,
  getSessionDetails,
  getUserByEmail,
} from "src/pages/api/user";

function UserGroup(): JSX.Element {
  const { status } = useSession();
  // const [token, setToken] = useState<string>("");
  const [userInformation, setUserInformation] = useState<any>([]);
  const [userToken, setUserToken] = useState("");

  useEffect(() => {
    getSessionDetails().then((response: any) => {
      // setToken(response?.user.user.token.token.userData.data[0].token);
      // setUserInformation(response?.user.user.token.token.userData.data[0].user);
      setUserToken(response?.user.user.token.token.userData.data[0].token);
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
    if (
      status === "authenticated" &&
      (userInformation.is_tenant_admin || userInformation.is_root_account)
    ) {
      getAllUserGroup(userToken).then((res) => {
        if (res.data.groups.length > 0) {
          Router.replace({
            pathname: "/admin-portal/user-management/user-group/usergroup-list",
          });
        } else {
          Router.replace({
            pathname:
              "/admin-portal/user-management/user-group/no-group-created",
          });
        }
      });
    }
  });

  return <div />;
}

export default UserGroup;
