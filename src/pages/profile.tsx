import { useState, useEffect } from "react";

import { useSession } from "next-auth/react";
import Router, { useRouter } from "next/router";

import ProfileNavContent from "src/Candidate/atoms/ProfileNavContent";
import ProfileNavItem from "src/Candidate/atoms/ProfileNavItem";
import AppLayout from "src/Candidate/layouts/AppLayout";
import ChangePasswordTab from "src/Candidate/molecules/ChangePasswordTab";
import ProfileTab from "src/Candidate/molecules/ProfileTab";

import { LoginProps } from "../services/dataTypeDefinition.type";

function Profile(props: LoginProps): JSX.Element {
  const { status } = useSession();
  const { userData } = props;
  const [inProgress, setInProgress] = useState(false);
  const router = useRouter();

  if (process.browser) {
    document.title = "Profile Page";
  }

  useEffect(() => {
    if (status === "unauthenticated" && inProgress === false) {
      Router.replace("/admin-portal/onboarding/sign-in");
    }
  }, [status]);

  const [activeTab, setActiveTab] = useState("tab1");

  if (status === "authenticated" && inProgress === false) {
    return (
      <AppLayout userData={userData} pageTitle="Profile" title="Profile">
        <div>
          <div className="my-10 text-[22px] font-bold text-black ">Profile</div>

          <div className="flex bg-white rounded-lg pt-4 gap-24 pl-14">
            <ProfileNavItem
              id="tab1"
              title="Profile"
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />

            <ProfileNavItem
              id="tab2"
              title="Change Password"
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          </div>

          <div className="w-full">
            <ProfileNavContent id="tab1" activeTab={activeTab}>
              <ProfileTab />
            </ProfileNavContent>
            <ProfileNavContent id="tab2" activeTab={activeTab}>
              <ChangePasswordTab
                setInProgress={setInProgress}
                routerParameter={router.query.passwordMsg + ""}
              />
            </ProfileNavContent>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <div className="flex w-full h-screen justify-center items-center">
      Loading...
    </div>
  );
}

export default Profile;
