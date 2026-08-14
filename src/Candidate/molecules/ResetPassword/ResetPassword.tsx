import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import axios from "axios";
import Button from "src/Candidate/atoms/Button";
import Heading from "src/Candidate/atoms/Heading";
import CrestLogo from "src/Candidate/atoms/CrestLogo/CrestLogo";
import { appURL } from "src/services/connection";
import AuthenticationModal from "../AuthenticationModal";
import styles from "./ResetPassword.module.css";

function ResetPassword(): JSX.Element {
  const [errorMessage, setErrorMessage] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [email, setEmail] = useState("");
  const [popupHeading, setPopupHeading] = useState("");
  const router = useRouter();

  const closeModal = () => {
    setLoginError(false);
  };

  const goToSignIn = () => {
    router.push({ pathname: "/sign-in" });
  };

  const sendEmail = () => {
    setShowLoading(true);
    if (email === "") {
      setShowLoading(false);
      setPopupHeading("Empty Email");
      setLoginError(true);
    } else {
      setShowLoading(false);
      setPopupHeading("Check your mailbox");
      setLoginError(true);

      axios
        .post(`${appURL}/user-account/password_reset`, {
          email,
        })
        .then((res) => {
          console.log("res", res);
        })
        .catch((err) => {
          setErrorMessage(err);
          setShowLoading(false);
        });
    }
  };

  const getAuthenticationModalMessage = (title: string) => {
    if (title === "Check your mailbox") {
      return (
        <div>
          {" "}
          If this email is registered, you will receive a password reset link on{" "}
          <span className={styles.setContactColor}>{email}</span>
        </div>
      );
    }
    if (title === "Empty Email") {
      return <div>Please enter your Email</div>;
    }
    if (title === "Sorry, email does not exist") {
      return (
        <div>
          We could not find an account associated with that email. Please try a
          different e-mail address.
        </div>
      );
    }
    return <div>Other issues</div>;
  };

  return (
    <div className={styles.mainFrame}>
      {loginError && (
        <AuthenticationModal
          topHeading={popupHeading}
          closeModal={closeModal}
          buttonAction={goToSignIn}
        >
          {getAuthenticationModalMessage(popupHeading)}
        </AuthenticationModal>
      )}
      <div className={styles.leftPane}>
        <div className={styles.leftPaneInner}>
          <div className={styles.logoArea}>
            <CrestLogo />
          </div>

          <Heading Tag="h1" variant="xxl" className="mt-10">
            Reset password
          </Heading>
          <div className={styles.subHeading2}>
            Enter your email address to receive password reset email
          </div>

          <div className={styles.subHeading3}>Email address</div>
          <div>
            <input
              type="email"
              className={styles.inputStyle}
              placeholder="example@crestagile.co.uk"
              id="email"
              aria-describedby="emailHelp"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className={styles.errorArea}>
            {showLoading === true ? (
              <div className="flex justify-center items-center">
                <div>
                  <Image
                    src="/icons/spinner.gif"
                    width={35}
                    height={35}
                    alt="spinner"
                  />
                </div>
              </div>
            ) : null}
            {errorMessage.length > 0 ? (
              <p className="w-75 py-2 alert-danger rounded text-center text-danger mt-3">
                {errorMessage}
              </p>
            ) : null}
          </div>
          <div className="w-full">
            <Button
              id="passwordResetButton"
              variant="primaryPrimaryTwo500"
              width="full"
              type="button"
              onClick={() => {
                sendEmail();
              }}
            >
              <span className="w-full text-center">Continue</span>
            </Button>
          </div>
          <div className={styles.backButtonArea}>
            <div className={styles.backButtonAreaInner}>
              <Link href="/sign-in">
                <a>
                  <Image
                    src="/icons/backArrow.svg"
                    alt="back button"
                    width={12}
                    height={12}
                  />
                </a>
              </Link>
              <Link href="/sign-in">Go Back</Link>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.rightPane}>
        <Image
          src="/icons/ResetPasswordBackground.png"
          alt="Sign in rocket"
          layout="fill"
        />
      </div>
    </div>
  );
}
export default ResetPassword;
