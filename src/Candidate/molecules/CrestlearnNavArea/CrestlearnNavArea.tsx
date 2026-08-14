import Image from "next/image";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { getSessionDetails } from "src/pages/api/user";
import ScoreSummaryCard from "src/Candidate/atoms/ScoreSummaryCard";
import { WEBSOCKET_BASE_URL } from "src/services/connection";
// import styles from "./CrestlearnNavArea.module.css";
import { CrestlearnNavAreaProps } from "./CrestlearnNavArea.types";
import UserProfileMenu from "../UserProfileMenu";
import PortalSwitch from "../PortalSwitch";

function CrestlearnNavArea(props: CrestlearnNavAreaProps) {
  const { data: session } = useSession();
  const [token, setToken] = useState<string>("");
  const [isRoot, setIsRoot] = useState<boolean>(false);
  const [isTenantAdmin, setIsTenantAdmin] = useState<boolean>(false);
  const { userScore, userName } = props;
  const profileImage = "";

  useEffect(() => {
    if (token === "") {
      getSessionDetails().then((response: any) => {
        setToken(response?.user.user.token.token.userData.data[0].token);
        setIsRoot(
          response?.user.user.token.token.userData.data[0].user.is_root_account
        );
        setIsTenantAdmin(
          response?.user.user.token.token.userData.data[0].user.is_tenant_admin
        );
        console.log(
          "token of the uni: ",
          response?.user.user.token.token.userData.data[0].user
        );
      });
    }
  });

  console.log("userToken of the uni: ", token);

  /* eslint-disable @typescript-eslint/no-unused-vars */
  let notificationRoom: string = "";
  const sessionEmail: string = session?.user.user.token.token.email;
  if (typeof sessionEmail === "string") {
    notificationRoom = sessionEmail.replace(".", "");
    notificationRoom = notificationRoom.replace(".", "");
    notificationRoom = notificationRoom.replace("@", "");
  }
  const websocketUrl = WEBSOCKET_BASE_URL + notificationRoom + "/";

  useEffect(() => {
    const socketRef = new WebSocket("wss://" + websocketUrl);
    socketRef.onopen = () => {};

    socketRef.onmessage = (e) => {};
  }, [websocketUrl]);

  return (
    <div className="flex flex-row-reverse gap-3 phone:gap-2">
      <div className="flex items-center gap-x-2 laptop:mt-8 desktop:-mt-1">
        <div className="self-center shrink-0">
          <UserProfileMenu
            name={userName}
            jobRole={""}
            profileImage={profileImage}
            usedOnAdminPortal={false}
          />
        </div>
        <div className="bg-[#C2C2C2] hidden tablet:inline-block desktop:inline-block laptop:inline-block self-center h-full shrink-0">
          {!isRoot && !isTenantAdmin ? null : (
            <svg
              width="2"
              height="24"
              viewBox="0 0 2 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M1 0V24" stroke="#C2C2C2" />
            </svg>
          )}
        </div>
        <div className="z-50 phone:hidden tablet:flex-1 desktop:flex-1 laptop:flex-1">
          <PortalSwitch
            usedOnAdminPortal={false}
            userIsAdmin={isRoot || isTenantAdmin}
          />
        </div>
      </div>
      <div className="border rounded shadow-md self-center px-2 shrink-0 phone:rounded-full phone:shadow-none phone:w-9 phone:h-9 phone:p-0 phone:flex phone:items-center phone:justify-center laptop:mt-8 desktop:-mt-1">
        <ScoreSummaryCard title="Score" score={userScore}>
          <span className="phone:hidden">
            <Image
              src="/icons/score_icon.svg"
              width={10}
              height={20}
              alt="score"
            />
          </span>
        </ScoreSummaryCard>
      </div>
    </div>
  );
}

export default CrestlearnNavArea;
