import { useEffect, useState } from "react";
import Router from "next/router";
import Head from "next/head";
import { useSession } from "next-auth/react";
import Image from "next/image";
import {
  getSessionDetails,
  UpdateUserLoginStatus,
  UpdateUserPasswordMain,
} from "src/pages/api/user";
import Button from "src/Candidate/atoms/Button";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Backdrop from "src/Candidate/molecules/Backdrop";
import MyEdvaultLogo from "public/images/saas-logo.svg";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";

import styles from "./change-password.module.css";

function ChangePasswordPage(): JSX.Element {
  const { status, data: session, update } = useSession();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [newPasswordIsEmpty, setNewPasswordIsEmpty] = useState(false);
  const [confirmPasswordIsEmpty, setConfirmPasswordIsEmpty] = useState(false);

  const [displaySuccessful, setDisplaySuccessful] = useState(false);
  const [errorMesg, setErrorMsg] = useState("");
  const [userEmail, setuserEmail] = useState("");
  const [userToken, setuserToken] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  console.log(
    setNewPasswordIsEmpty,
    setConfirmPasswordIsEmpty,
    setDisplaySuccessful
  );

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/admin-portal/onboarding/sign-in");
    } else {
      getSessionDetails().then((response: any) => {
        if (response === null || response === undefined) {
          Router.replace(
            {
              pathname: "/admin-portal/onboarding/sign-in",
            },
            "/admin-portal/onboarding/sign-in"
          );
        } else {
          setuserEmail(response.user.user.token.token.email);
          setuserToken(response.user.user.token.token.userToken);
        }
      });
    }
  }, []);

  const processPassword = () => {
    if (newPassword === "") {
      setNewPasswordIsEmpty(true);
      setConfirmPasswordIsEmpty(false);
    } else if (confirmPassword === "") {
      setNewPasswordIsEmpty(false);
      setConfirmPasswordIsEmpty(true);
    } else if (newPassword !== confirmPassword) {
      setNewPasswordIsEmpty(false);
      setConfirmPasswordIsEmpty(false);
      setErrorMsg("Passwords do not match");
    } else {
      setNewPasswordIsEmpty(false);
      setConfirmPasswordIsEmpty(false);
      setErrorMsg("");
      setIsLoading(true);
      UpdateUserPasswordMain(
        userEmail,
        session?.user.user.token.token.userPasword,
        newPassword,
        userToken
      ).then(() => {
        UpdateUserLoginStatus(userToken).then(() => {
          setIsLoading(false);
          setDisplaySuccessful(true);

          update({
            ...session,
            user: {
              ...session?.user,
              user: {
                ...session?.user.user,
                token: {
                  ...session?.user.user.token,
                  token: {
                    ...session?.user.user.token.token,
                    isFirstTime: false,
                  },
                },
              },
            },
          });
          // .then(() => window.dispatchEvent(new CustomEvent("passwrod-changed")))

          setTimeout(() => {
            // setDisplaySuccessful(false)
            Router.replace("/candidate/course-library/my-courses/all-courses");
          }, 1300);
        });
      });
    }
  };

  return (
    <>
      <Head>
        <title>Change Password | Myedvaults</title>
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
      <div className={styles.frame}>
        {isLoading && <LoadingSpinner />}
        {displaySuccessful && (
          <Backdrop>
            <div className={styles.modalFrame}>
              <div className="w-full flex justify-end px-8 phone:px-4">
                <img src="/icons/close-circle.svg" alt="" />
              </div>
              <div className="w-full flex justify-center mt-8">
                <img src="/icons/passwordChangedImage.svg" alt="" />
              </div>
              <div className="w-full text-center text-3xl font-bold mt-6">
                Password Changed
              </div>
              <div className="w-full phone:px-6 text-[#7B7B7B] text-center mt-6">
                Your password has been changed successfully,
              </div>
              <div className="w-full phone:px-6 text-[#7B7B7B] text-center mt-2">
                You will be redirected to your dashboard shortly.
              </div>
            </div>
          </Backdrop>
        )}
        <div className={styles.leftPane}>
          <div className={styles.leftInnerFrame}>
            <div className="text-red-500 font-bold">
              <Image src={MyEdvaultLogo} />
            </div>
            <div className="text-3xl font-bold mt-20">Change Password</div>
            <div className="text-xl text-[#7B7B7B]">
              Hey there, set up a new password for your account
            </div>

            <div className="w-full mt-8">
              <CrestAgileInput
                variant="password"
                height="medium"
                width="full"
                getInputedValue={setNewPassword}
                value={newPassword}
                label="New Password"
                required
                isEmpty={newPasswordIsEmpty}
              />
            </div>

            <div className="w-full mt-4">
              <CrestAgileInput
                variant="password"
                height="medium"
                width="full"
                getInputedValue={setConfirmPassword}
                value={confirmPassword}
                label="Confirm New Password"
                required
                isEmpty={confirmPasswordIsEmpty}
              />
            </div>
            <div className="mt-8 phone:mt-12">
              <div className="w-full text-red-500 text-sm text-center mb-4">
                {errorMesg}
              </div>
              <Button
                id="signInButton"
                variant="primaryBlue500"
                width="full"
                onClick={() => {
                  processPassword();
                }}
              >
                <span className="w-full text-center">Change Password</span>
              </Button>
            </div>
          </div>
        </div>
        <div className={styles.rightPane}>
          <div className="w-[90%] h-[90%] relative">
            <Image
              src="/images/change-password-image.svg"
              layout="fill"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default ChangePasswordPage;
