import Router from "next/router";
import ShareIcon from "src/Candidate/atoms/Icons/ShareIcon";
import Button from "@/admin/atoms/Button";
import { PortalSwitchProps } from "./PortalSwitch.types";

function PortalSwitch(props: PortalSwitchProps) {
  const { usedOnAdminPortal, userIsAdmin = false } = props;

  return (
    <div className="w-full ">
      {!usedOnAdminPortal && userIsAdmin ? (
        <div className="w-full self-center">
          <Button
            width="full"
            variant="secondaryBlue500"
            id="protal-switch-botton"
            onClick={() => {
              Router.push({
                pathname: usedOnAdminPortal
                  ? "/candidate/course-library/my-courses/all-courses"
                  : "/admin-portal/course-library/all-courses",
              });
            }}
          >
            <div className="flex gap-x-1 place-content-center">
              <div className=" self-center">
                {usedOnAdminPortal ? "Learners Portal" : "Admin Portal"}
              </div>
              <div className=" self-center">
                <ShareIcon />
              </div>
            </div>
          </Button>
        </div>
      ) : !userIsAdmin && !usedOnAdminPortal ? null : (
        <div className="w-full self-center">
          <Button
            width="full"
            variant="secondaryBlue500"
            id="protal-switch-botton"
            onClick={() => {
              Router.push({
                pathname: usedOnAdminPortal
                  ? "/candidate/course-library/my-courses/all-courses"
                  : "/admin-portal/course-library/all-courses",
              });
            }}
          >
            <div className="flex gap-x-1 place-content-center">
              <div className=" self-center">
                {usedOnAdminPortal ? "Learners Portal" : "Admin Portal"}
              </div>
              <div className=" self-center">
                <ShareIcon />
              </div>
            </div>
          </Button>
        </div>
      )}
    </div>
  );
}

export default PortalSwitch;
