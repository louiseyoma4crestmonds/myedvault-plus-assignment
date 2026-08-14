import { useState } from "react";
import { signIn } from "next-auth/react";
import router from "next/router";

import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Button from "@/admin/atoms/Button";

import { passwordValidation } from "src/services/utilities/passwordValidation";
import { createNewPassword } from "src/pages/api/user";
import { adminLogin } from "src/pages/api/user/admin";
import LandingPageNavArea from "../LandingPageComponents/LandingPageNavArea";
import AdminOnboardingBottomArea from "../AdminOnboardingBottomArea";
import ResetLinkNPasswordModal from "../OnboardingComponents/ResetLinkNPasswordModal";
import styles from "./CreateNewPasswordAdminBackground.module.css";
import PasswordNotChanged from "./PasswordNotChanged";

type ChangePasswordType = {
  token: any;
};

function CreateNewPasswordAdminBackground(
  props: ChangePasswordType
): JSX.Element {
  const { token } = props;

  const [disableBtn, setDisableBtn] = useState(true);

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [password2, setPassword2] = useState("");
  const [password2Error, setPassword2Error] = useState("");

  const [btnButtonText, setBtnButtonText] = useState("Save Password");
  const [isLoading, setIsLoading] = useState(false);
  const [displayResetModal, setDisplayResetModal] = useState(false);
  const [displayPasswordNotChangedModal, setDisplayPasswordNotChangedModal] =
    useState(false);

  const resetPageErrorValues = () => {
    setPassword2Error("");
    setPasswordError("");
  };

  const checkInputFields = () => {
    // resetPageErrorValues();
    setDisableBtn(!(password !== "" && password2 !== ""));
  };

  const submitDetails = () => {
    resetPageErrorValues();
    setDisableBtn(true);
    if (passwordValidation(password)) {
      if (passwordValidation(password)) {
        if (password !== password2) {
          setPassword2Error("Password does not match");
        } else {
          setPassword2Error("");
          setIsLoading(true);
          setBtnButtonText("Processing ...");
          adminLogin(`${localStorage.getItem("userEmail")}`, password).then(
            async (loginResponse) => {
              if (loginResponse?.data?.status === "Success") {
                setDisplayPasswordNotChangedModal(true);
              } else {
                createNewPassword(
                  token,
                  password,
                  `${localStorage.getItem("userEmail")}`
                ).then(() => {
                  adminLogin(
                    localStorage.getItem("userEmail") || "",
                    password
                  ).then(async (loginResponse2) => {
                    //  console.log("Login response", loginResponse2);
                    if (loginResponse2?.data?.status === "Success") {
                      await signIn("credentials", {
                        email: localStorage.getItem("userEmail") || "",
                        password: password,
                        redirect: false,
                      });

                      setDisplayResetModal(true);
                      setIsLoading(false);
                      setBtnButtonText("Save Password");
                      // console.log(
                      //   "createPasswordResponse",
                      //   createPasswordResponse
                      // );

                      // router.replace("/admin-portal/course-manager/all-courses");
                    } else {
                      // setDisplayLoginError(true)
                    }
                  });
                });
              }
            }
          );

          // setDisplayResetModal(true);
          // setIsLoading(false);
          // setBtnButtonText("Save Password");
          // console.log("createPasswordResponse", createPasswordResponse);
          //  });
        }
      } else {
        setDisableBtn(false);
        setPasswordError(
          "Password must be greater than 8 characters, it must contain at least one uppercase and one special character"
        );
      }
    } else {
      setDisableBtn(false);
      setPasswordError(
        "Password must be greater than 8 characters, it must contain at least one uppercase and one special character"
      );
    }
  };

  const callBackAction = () => {
    setDisplayResetModal(false);
    router.replace("/admin-portal/course-manager/all-courses");
  };

  const retryNewPassword = () => {
    setDisplayPasswordNotChangedModal(false);
    setBtnButtonText("Save Password");
    setIsLoading(false);
  };

  return (
    <div className={styles.frame}>
      <LandingPageNavArea showDesktopMenu={false} />
      {displayPasswordNotChangedModal && (
        <PasswordNotChanged setDisplayModal={retryNewPassword} />
      )}
      <div className={styles.middlePane}>
        {displayResetModal && (
          <ResetLinkNPasswordModal
            closeModal={setDisplayResetModal}
            variant={"save"}
            userEmail={localStorage.getItem("userEmail") || ""}
            callBackAction={callBackAction}
          />
        )}
        <div className={`${styles.accountFrame}  pt-5 w-[50%] `}>
          <div className={styles.contentArea}>
            <div className="w-full flex justify-center">
              <div className={styles.innerContentArea}>
                <div className="w-full font-medium text-3xl flex justify-center text-[#262626]">
                  Create a New Password
                </div>
                <div className="w-full flex justify-center text-center text-[#555555]">
                  Set a strong password to secure your account.
                </div>

                <div className="w-full mt-10 flex flex-col gap-y-8">
                  <CrestAgileInput
                    variant="password"
                    height="medium"
                    width="full"
                    getInputedValue={setPassword}
                    value={password}
                    label="New Password"
                    required
                    actionCallBack={checkInputFields}
                    placeholder="New Password"
                    id="passwordValue"
                    errMsg={passwordError}
                  />

                  <CrestAgileInput
                    variant="password"
                    height="medium"
                    width="full"
                    getInputedValue={setPassword2}
                    value={password2}
                    label="Re-enter New Password"
                    required
                    actionCallBack={checkInputFields}
                    placeholder="Re-enter New Password"
                    id="password2Value"
                    errMsg={password2Error}
                  />
                </div>

                <div className="w-full flex flex-col mt-10">
                  <Button
                    variant="landing-primary2"
                    disabled={disableBtn}
                    onClick={() => {
                      submitDetails();
                    }}
                    id="sign-up-trial-account"
                  >
                    <p className="w-full h-full py-6 flex items-center justify-center">
                      {isLoading && (
                        <img
                          src="/images/loading4.gif"
                          alt="loading"
                          className="w-12 h-10 mr-2"
                        />
                      )}
                      {btnButtonText}
                    </p>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AdminOnboardingBottomArea />
    </div>
  );
}

export default CreateNewPasswordAdminBackground;
