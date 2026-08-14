import { useRef } from "react";
import { useRouter } from "next/router";
import { useOnClickOutside } from "usehooks-ts";
import Button from "@/admin/atoms/Button";
import Backdrop from "../../Backdrop";
import styles from "./ResetLinkNPasswordModal.module.css";

export type ModelType = "reset" | "save";

type ResetLinkNPasswordModalProps = {
  closeModal: (arg: boolean) => void;
  variant: ModelType;
  userEmail?: string;
  password?: string;
  callBackAction?: () => void;
  page?: string;
};

function ResetLinkNPasswordModal(
  props: ResetLinkNPasswordModalProps
): JSX.Element {
  const router = useRouter();
  const {
    closeModal,
    variant,
    userEmail = "",
    password = "",
    callBackAction,
    page,
  } = props;

  console.log(userEmail, password);
  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    closeModal(false);
    if (callBackAction) {
      callBackAction();
    }
    router.replace("/admin-portal/onboarding/sign-in");
  });

  return (
    <Backdrop>
      <div className={styles.frame} ref={outerFrame}>
        <div className="w-full flex justify-center ">
          <img
            src="/icons/tick-square.svg"
            className="phone:w-[64px] phone:h-[64px]"
            alt="tick sqaure"
          />
        </div>
        <div
          className={`w-full mt-6 flex justify-center font-bold text-[30px] leading-[150%] 
                    text-[#05AA4B] phone:px-6 phone:text-center`}
        >
          {variant === "save"
            ? "Your Password Successfully Saved!"
            : "Reset Link Sent Successfully!"}
        </div>

        <div className="w-full flex justify-center mt-2">
          <div className="w-[70%] phone:w-[90%] text-center leading-[150%] text-[16px] phone:px-6">
            {variant === "save"
              ? `Your password has been successfully saved! You can now log in with your new password.`
              : "We've sent a password reset link to your email. Check your inbox and follow the instructions to reset your password."}
          </div>
        </div>
        <div className="w-full flex justify-center mt-8">
          {variant === "reset" && (
            <div className="w-[90%] border border-dashed border-[#979797]" />
          )}

          <input type="hidden" value={page} id="test-link-page" />
        </div>

        {variant === "reset" && (
          <div className="w-full pl-[5%] mt-6 text-[#555555]">
            <div className=" font-medium w-full">{"What's Next?"}</div>

            <ul className="text-[16px]">
              <li>
                {"Didn't receive the email? "}
                <span
                  className="text-[#4856DD] cursor-pointer"
                  tabIndex={0}
                  role="button"
                  onKeyDown={() => {}}
                  onClick={() => {
                    closeModal(false);
                  }}
                >
                  [Resend Link]
                </span>
              </li>
              <li>
                {" "}
                Need help?{" "}
                <span className="text-[#4856DD] cursor-pointer">
                  [Contact Support]
                </span>
              </li>
            </ul>
          </div>
        )}

        <div className="w-full flex justify-center mt-10">
          <div className="w-[50%] phone:w-[80%]">
            {variant === "save" ? (
              <Button
                variant="landing-primary2"
                onClick={() => {
                  if (variant === "save") {
                    if (callBackAction) {
                      callBackAction();
                    }
                  }
                }}
                id="reset-action-success"
              >
                <p className="w-full py-6">Continue to your Dashboard</p>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default ResetLinkNPasswordModal;
