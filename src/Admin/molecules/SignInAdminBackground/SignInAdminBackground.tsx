import router from "next/router";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import Button from "@/admin/atoms/Button";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import AdminOnboardingBottomArea from "../AdminOnboardingBottomArea";
import LandingPageNavArea from "../LandingPageComponents/LandingPageNavArea";
import styles from "./SignInAdminBackground.module.css";

function SignInAdminBackground(): JSX.Element {
  const [disableBtn, setDisableBtn] = useState(true);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [loginError, setDisplayLoginError] = useState(false);
  const [btnText, setBtnText] = useState("Sign in");
  const [isLoading, setIsLoading] = useState(false);

  // useEffect(()=>{
  //  // const emailValue = document.getElementById("email") ;
  //   // const passValue = document.getElementById("password") ;
  //   // const panel = document.getElementById("inputBackPanel");
  //   // if(emailValue){
  //   //   emailValue.click();
  //   //   emailValue.focus()
  //   //   panel?.click()
  //   //     console.log("gggggggg",emailValue)
  //   // }

  //  // setDisableBtn(!(email !== "" && password !== ""));

  //       // Get a reference to the input element
  //       var inputElement = document.getElementById('email') as HTMLInputElement;
  //       console.log("in document area.....")
  //       // Check if the element exists and has a value
  //       if (inputElement && inputElement?.value) {
  //           var autocompleteValue = inputElement.value;
  //           console.log('Autocomplete value on page load:', autocompleteValue);
  //           // You can now use the autocompleteValue for further processing
  //       } else {
  //           console.log('Autocomplete input not found or has no value on page load.');
  //       }

  // },[])

  function resetPageErrorValues() {
    setEmailError("");
    setPasswordError("");
    setIsLoading(false);
    setBtnText("Sign in");
    setDisplayLoginError(false);
  }

  const checkInputFields = () => {
    resetPageErrorValues();
    setDisableBtn(!(email !== "" && password !== ""));
  };

  const submitDetails = async () => {
    setEmailError("");
    setPasswordError("");
    if (email === "") {
      setEmailError("This field is required");
    } else if (password === "") {
      setPasswordError("This field is required");
    } else {
      setIsLoading(true);
      setBtnText("Authenticating user...");
      setDisableBtn(true);
      localStorage.setItem("emailT", email);
      localStorage.setItem("tokenPass", password);
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      setIsLoading(false);
      setBtnText("Sign in");
      setDisableBtn(false);
      if (!result?.ok) {
        setDisplayLoginError(true);
      }
    }
  };

  return (
    <div className={styles.frame}>
      <LandingPageNavArea showDesktopMenu />

      <div className={styles.middlePane}>
        <div className={`${styles.accountFrame}  pt-5 w-[50%] `}>
          <div className={styles.contentArea}>
            <div className="w-full flex justify-center">
              <div
                id="inputBackPanel"
                className={styles.innerContentArea}
                onKeyDown={(e) => {
                  if (e.code === "Enter" || e.code === "NumpadEnter") {
                    submitDetails();
                  } else {
                    console.log("");
                  }
                }}
                tabIndex={0}
                role="button"
              >
                <div className="w-full font-medium text-3xl flex justify-center text-[#262626]">
                  Sign into your account.
                </div>
                <div className="w-full flex justify-center text-center text-[#555555]">
                  Access your dashboard and manage your learning seamlessly.
                </div>

                <div className="w-full mt-10 flex flex-col gap-y-8">
                  <CrestAgileInput
                    variant="text"
                    height="medium"
                    width="full"
                    getInputedValue={setEmail}
                    value={email}
                    label="Email Address"
                    required
                    actionCallBack={checkInputFields}
                    placeholder="Placeholder input"
                    id="email"
                    errMsg={emailError}
                  />

                  <div className="w-full">
                    <CrestAgileInput
                      variant="password"
                      height="medium"
                      width="full"
                      getInputedValue={setPassword}
                      value={password}
                      label="Password"
                      required
                      actionCallBack={checkInputFields}
                      placeholder="********************"
                      id="password"
                      errMsg={passwordError}
                    />
                    <div className="w-full flex justify-end text-[#4856DD] ml-4 px-4 mt-2 cursor-pointer">
                      <Link href="/admin-portal/onboarding/forgot-password">
                        <a id="forgot-password-link"> Forgot Password?</a>
                      </Link>
                    </div>
                  </div>
                </div>

                {loginError && (
                  <div className="w-full h-[80px] mt-10 flex justify-center">
                    <div className="w-[363px] h-full bg-[#FFEAEE] flex items-center justify-center rounded-lg border border-[#FF2728]">
                      <img
                        src="/icons/danger.svg"
                        width={32}
                        height={32}
                        alt="danger"
                      />
                      <span className="text-[#262626] ml-2">
                        Email Address or Password incorrect
                      </span>
                    </div>
                  </div>
                )}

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
                      <span>{btnText}</span>
                    </p>
                  </Button>

                  <div className="text-[#262626] mt-4 w-full flex justify-center">
                    Don’t have an account?
                    <span
                      tabIndex={0}
                      onKeyDown={() => {}}
                      role="button"
                      className="text-[#4856DD] ml-4 cursor-pointer underline"
                      onClick={() => {
                        router.push("/sign-up");
                      }}
                    >
                      Sign up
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

export default SignInAdminBackground;
