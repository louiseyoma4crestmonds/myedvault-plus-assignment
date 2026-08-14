import { useState } from "react";
import { useRouter } from "next/router";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Button from "@/admin/atoms/Button";
import { sendResetLink } from "src/pages/api/user";
import LandingPageNavArea from "../LandingPageComponents/LandingPageNavArea";
import AdminOnboardingBottomArea from "../AdminOnboardingBottomArea";
import ResetLinkNPasswordModal from "../OnboardingComponents/ResetLinkNPasswordModal";
import styles from "./ForgotPasswordAdminBackground.module.css";

function ForgotPasswordAdminBackground(): JSX.Element {
  const router = useRouter();
  const [disableBtn, setDisableBtn] = useState(true);
  const [email, setEmail] = useState("");
  const [btnButtonText, setBtnButtonText] = useState("Send Reset Link");
  const [isLoading, setIsLoading] = useState(false);
  const [displayResetModal, setDisplayResetModal] = useState(false);
  const [pageLink, setPageLink] = useState("");

  const checkInputFields = () => {
    setDisableBtn(!(email !== ""));
  };

  const sendLink = () => {
    setIsLoading(true);
    setBtnButtonText("Processing...");
    setDisableBtn(true);

    sendResetLink(email).then((resetLinkResponse) => {
      setIsLoading(false);
      setBtnButtonText("Send Reset Link");
      setDisableBtn(false);
      console.log("resetLinkResponse", resetLinkResponse);
      if (resetLinkResponse.data.message === "success") {
        setDisplayResetModal(true);
        localStorage.clear();
        localStorage.setItem("userEmail", email);
        setPageLink(resetLinkResponse.data.link);

        console.log("resetLinkResponse", resetLinkResponse);
      }
    });
  };

  const callBackAction = () => {
    setDisplayResetModal(false);
  };

  return (
    <div className={styles.frame}>
      <LandingPageNavArea showDesktopMenu={false} />

      <div className={styles.middlePane}>
        {displayResetModal && (
          <ResetLinkNPasswordModal
            closeModal={setDisplayResetModal}
            variant={"reset"}
            userEmail={email}
            callBackAction={callBackAction}
            page={pageLink}
          />
        )}
        <div className={`${styles.accountFrame}  pt-5 w-[50%] `}>
          <div className={styles.contentArea}>
            <div className="w-full flex justify-center">
              <div className={styles.innerContentArea}>
                <div className="w-full font-medium text-3xl flex justify-center text-[#262626]">
                  Forgot Your Password?
                </div>
                <div className="w-full flex justify-center text-center text-[#555555]">
                  No worries! Enter your registered email address, and
                  we`&apos;`ll send you a link to reset your password.
                </div>

                <div className="w-full mt-10 flex flex-col gap-y-8">
                  <CrestAgileInput
                    variant="email"
                    height="medium"
                    width="full"
                    getInputedValue={setEmail}
                    value={email}
                    label="Email Address"
                    required
                    actionCallBack={checkInputFields}
                    placeholder="Example@gmail.com"
                    id="emailValue"
                  />
                </div>

                <div className="w-full flex flex-col mt-10">
                  <Button
                    variant="landing-primary2"
                    disabled={disableBtn}
                    onClick={() => {
                      sendLink();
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

                  <div className="text-[#262626] mt-4 w-full flex justify-center">
                    Remember Password?
                    <span
                      tabIndex={0}
                      onKeyDown={() => {}}
                      role="button"
                      className="text-[#4856DD] ml-4 cursor-pointer underline"
                      onClick={() => {
                        router.push("/admin-portal/onboarding/sign-in");
                      }}
                    >
                      Sign in
                    </span>
                  </div>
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

export default ForgotPasswordAdminBackground;
