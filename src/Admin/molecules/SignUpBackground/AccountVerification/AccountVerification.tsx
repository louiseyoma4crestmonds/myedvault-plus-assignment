import { useEffect, useRef, useState } from "react";

import { requestVerificationCode, verifyCode } from "src/pages/api/user";
import styles from "./AccountVerification.module.css";

export type AccountVerificationProps = {
  setDisableBtn: (arg: boolean) => void;
  setBntText: (arg: string) => void;
  email: string;
  companyName: string;
  setDisplaySuccessModal: (arg: boolean) => void;
};

function AccountVerification(props: AccountVerificationProps): JSX.Element {
  const {
    setDisableBtn,
    setBntText,
    email,
    companyName,
    setDisplaySuccessModal,
  } = props;

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  // const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  // const [showErrorMessage, setShowErrorEMessage] = useState(false);
  const inputRefs = useRef<any>([]);
  const [verificationCodeMessage, setVerificationCodeMessage] = useState(
    "Invalid verification code"
  );

  const [invalidCode, setInvalidCode] = useState(false);
  const [displayCountDown, setDisplayCountDown] = useState(true);
  const [accountVerified, setAccountVerified] = useState(false);
  console.log(
    // showSuccessMessage,
    // showErrorMessage,
    setInvalidCode,
    setDisplayCountDown
  );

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
      setBntText("Verifying Code...");
      setDisableBtn(true);
      setCodeComplete(true);
      setDisplayCountDown(true);

      verifyCode(email, companyName, enteredOTP).then((response) => {
        console.log("testing verification", response);
        if (response.data.status === "success") {
          setAccountVerified(true);
          setDisplaySuccessModal(true);
          setInvalidCode(false);
          setDisplayCountDown(false);
        } else {
          setMinutes(2);
          setSeconds(59);
          setBntText("Verify");
          setInvalidCode(true);
        }
      });
    } else if (!(verificationCodeMessage === "Verification Code Expired")) {
      setBntText("Verify");
      setDisableBtn(true);
      setCodeComplete(false);
      setInvalidCode(false);
    }
  }, [otp]);

  const resendCode = () => {
    requestVerificationCode(email, companyName).then((response) => {
      if (response.data.status === "success") {
        setMinutes(2);
        setSeconds(59);
        setVerificationCodeMessage("Invalid Verification Code");
        setBntText("Verify");
        setInvalidCode(false);
        setOtp(["", "", "", "", "", ""]);
      }
    });
  };

  const handleExpiredToken = () => {
    setVerificationCodeMessage("Verification Code Expired");
    setBntText("Verify");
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

  // const handleOTPVerification = () => {
  //   const enteredOTP = otp.join("");
  //   if (enteredOTP.length === 6) {
  //     setShowErrorEMessage(false);
  //     setShowSuccessMessage(true);
  //   } else {
  //     setShowErrorEMessage(true);
  //     setShowSuccessMessage(false);
  //   }
  // };

  //  console.log(handleOTPVerification);

  return (
    <div className={styles.frame}>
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
              invalidCode && codeComplete ? "text-[#FF2728]" : "text-[#262626]"
            } 
                            border-2 ${
                              invalidCode && codeComplete
                                ? "border-[#FF2728]"
                                : "border-zinc-800/60"
                            } rounded-lg outline-none focus:border-${
              invalidCode && codeComplete ? "#FF2728" : "indigo-500/40"
            } 
                            transition-all`}
          />
        ))}
      </div>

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
  );
}

export default AccountVerification;
