import { useEffect, useRef, useState } from "react";
import Router from "next/router";
import { requestVerificationCode, verifyCode } from "src/pages/api/user";
import Button from "src/Candidate/atoms/Button";
import CreateAccountSuccessModal from "@/admin/molecules/ContactUsBackground/CreateAccountSuccessModal";
import styles from "./AccountVerification.module.css";

export type AccountVerificationProps = {
  isVerified: boolean;
  userEmail: string;
  userPassword: string;
  companyName: string;
};

function AccountVerification(Props: AccountVerificationProps): JSX.Element {
  const { isVerified, userEmail, userPassword, companyName } = Props;
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<any>([]);
  const [verificationCodeMessage, setVerificationCodeMessage] = useState(
    "Invalid verification code"
  );

  const [buttonText, setButtonText] = useState("Verify");
  const [email, setEmail] = useState("");
  const [accountActivated, setAccountActivated] = useState(isVerified);
  const [invalidCode, setInvalidCode] = useState(false);
  const [disableButton, setDisableButton] = useState(true);
  const [displayCountDown, setDisplayCountDown] = useState(true);
  const [displaySucessModal, setDisplaySuccessModal] = useState(false);
  const [accountVerified, setAccountVerified] = useState(false);

  const duration = 3;
  const s = 60;
  const [minutes, setMinutes] = useState(duration - 1);
  const [seconds, setSeconds] = useState(59);

  const [codeComplete, setCodeComplete] = useState(false);

  useEffect(() => {
    const enteredOTP = otp.join("");
    if (
      enteredOTP.length === 6 &&
      !(verificationCodeMessage === "Verification Code Expired")
    ) {
      setButtonText("Verifying Code...");
      setDisableButton(true);
      setCodeComplete(true);
      setDisplayCountDown(true);

      verifyCode(Router.query.email, Router.query.companyName, enteredOTP).then(
        (response) => {
          if (response?.data?.status === "success") {
            setAccountVerified(true);
            Router.push({
              pathname: "/subscription/payment",
              query: {
                email,
                selectedPackage: localStorage.getItem("selectedPackage"),
              },
            });
            console.log(setAccountActivated);
          } else {
            setMinutes(2);
            setSeconds(59);
            setButtonText("Verify");
            setInvalidCode(true);
          }
        }
      );
    } else if (!(verificationCodeMessage === "Verification Code Expired")) {
      setButtonText("Verify");
      setDisableButton(true);
      setCodeComplete(false);
      setInvalidCode(false);
    }
  }, [otp]);

  useEffect(() => {
    const localStorageEmail = localStorage.getItem("email");

    if (localStorageEmail === null) {
      if (Router?.query?.email !== undefined) {
        setEmail(Router?.query?.email.toString());
      }
    } else {
      setEmail(localStorageEmail);
    }
  }, []);

  const resendCode = () => {
    requestVerificationCode(Router.query.email, Router.query.companyName).then(
      (response) => {
        if (response?.data?.status === "success") {
          setMinutes(2);
          setSeconds(59);
          setVerificationCodeMessage("Invalid Verification Code");
          setButtonText("Verify");
          setInvalidCode(false);
          setOtp(["", "", "", "", "", ""]);
        }
      }
    );
  };

  const handleExpiredToken = () => {
    setVerificationCodeMessage("Verification Code Expired");
    setButtonText("Verify");
    setInvalidCode(true);
  };

  useEffect(() => {
    if (!accountVerified) {
      const interval = setInterval(() => {
        if (minutes !== 0 || seconds !== 0) {
          if (seconds === s) {
            setMinutes((prevCounter) => prevCounter - 1);
          }
          if (seconds === 0) {
            setSeconds(s);
            setMinutes((prevCounter) => prevCounter - 1);
          }
          setSeconds((prevCounter) => prevCounter - 1);
        }

        if (minutes === 0 && seconds === 0) {
          handleExpiredToken();
        }
      }, 1000);

      return () => {
        clearInterval(interval);
      };
    }
  }, [seconds]);

  const handleChange = (index: any, value: any) => {
    if (/^\d*$/.test(value) && value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < otp.length - 1) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (index: any, e: any) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  return (
    <div className={styles.frame}>
      <div className="text-center text-black800 space-y-2">
        <div className="font-medium text-4xl ">Account Verification</div>
        <div>Enter the 6-digit code sent to {email}...</div>
      </div>
      <div className="flex justify-center space-x-8 phone:space-x-0 phone:justify-evenly mt-10 phone:w-full phone:px-0">
        {otp.map((digit, index) => (
          <input
            type="text"
            maxLength={1}
            value={digit}
            id={`code-value${index}`}
            onChange={(e) => {
              handleChange(index, e.target.value);
            }}
            onKeyDown={(e) => {
              handleKeyDown(index, e);
            }}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            className={`w-16 h-20 phone:w-11 phone:h-12 text-center text-2xl font-bole bg-[#FAFAFA] ${
              invalidCode && codeComplete ? "text-[#FF2728]" : "text-[#262626] "
            } 
                            border-2 ${
                              invalidCode && codeComplete
                                ? "border-[#FF2728]"
                                : "border-zinc-800/60"
                            } rounded-lg outline-none focus:border-${
              invalidCode && codeComplete ? "#FF2728" : "indigo-500/40"
            } 
                            transition-all ${
                              accountActivated
                                ? "pointer-events-none opacity-40"
                                : ""
                            }`}
          />
        ))}
      </div>

      {accountActivated ? null : (
        <div>
          {displayCountDown &&
            verificationCodeMessage !== "Verification Code Expired" && (
              <div className="w-full text-[16px] leading-[150%] mt-6 text-[#555555] flex justify-center items-center">
                Expires in{" "}
                <span className="ml-2  text-[#4856DD] underline">
                  {("0" + minutes).slice(-2)}:{("0" + seconds).slice(-2)}
                </span>
              </div>
            )}

          {invalidCode && (
            <div className="w-full text-[16px] leading-[150%] mt-6 text-[#FF2728] flex phone:flex-col justify-between items-center">
              <span className="phone:mt-2" id="verification-message">
                {verificationCodeMessage}
              </span>
              <span
                className="text-[#4856DD] underline phone:mt-6 cursor-pointer"
                onKeyDown={() => {}}
                tabIndex={0}
                role="button"
                onClick={() => {
                  resendCode();
                }}
              >
                Request a new code
              </span>
            </div>
          )}
        </div>
      )}

      <div>
        {accountActivated ? (
          <div className="space-y-16">
            <div className="border-green500 text-green500 py-4 px-8 bg-green50 text-center border border-2 border- rounded-lg">
              Account Verified Already, Click on the button below to continue ✅
            </div>
            <Button
              onClick={() => {
                Router.push({
                  pathname: "/subscription/payment",
                  query: {
                    email,
                    selectedPackage: localStorage.getItem("selectedPackage"),
                  },
                });
              }}
              width="full"
              variant="primaryBlue500"
            >
              <div className="w-full text-center">Continue</div>
            </Button>
          </div>
        ) : (
          <div
            className={disableButton ? "opacity-40 pointer-events-none" : ""}
          >
            <Button width="full" variant="primaryBlue500">
              <div className="w-full text-center">{buttonText}</div>
            </Button>
          </div>
        )}
      </div>

      {displaySucessModal && (
        <CreateAccountSuccessModal
          closeModal={setDisplaySuccessModal}
          variant={"create account"}
          userEmail={userEmail}
          userPassword={userPassword}
          companyName={companyName}
        />
      )}
    </div>
  );
}

export default AccountVerification;
