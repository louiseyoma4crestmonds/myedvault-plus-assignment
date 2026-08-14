import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Button from "@/admin/atoms/Button";
import { industryOption } from "@/sharedComponents/AppData/sharedData";
import { validateEmail } from "src/pages/api/user/admin";
import { passwordValidation } from "src/services/utilities/passwordValidation";
import {
  checkTenantEmail,
  createNewTenantTrial,
  getCountryData,
} from "src/pages/api/user";
import { createPaymentIntent } from "src/pages/api/pricing";
import Loading from "src/Candidate/atoms/Loading";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import PaymentForm from "@/admin/organisms/PaymentForm";
import AccountVerification from "./AccountVerification/AccountVerification";
import CreateAccount from "./CreateAccount";
import CompanySetUp from "./CompanySetUp";
import styles from "./SignUpBackground.module.css";
import AdminOnboardingBottomArea from "../AdminOnboardingBottomArea";
import LandingPageNavArea from "../LandingPageComponents/LandingPageNavArea";
import SignupPageNavMenu from "../SignupPageNavMenu";
import CreateAccountSuccessModal from "../ContactUsBackground/CreateAccountSuccessModal/CreateAccountSuccessModal";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY !== undefined
    ? process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    : ""
);

type SignUpBackgroundProp = {
  userEmail: string;
  planSetting: string;
};

function SignUpBackground(props: SignUpBackgroundProp): JSX.Element {
  const router = useRouter();

  const { userEmail, planSetting } = props;

  const [accountIsVerified, setAccountIsVerified] = useState(false); // louis

  const [currentTab, setCurrentTab] = useState(1);

  const [displayPlan, setDisplayPlan] = useState(planSetting !== "showplan");
  // true
  const [email, setEmail] = useState(
    userEmail === "undefined" ? "" : userEmail
  );
  const [emailIsEmpty, setEmailIsEmpty] = useState(false);
  const [emailError, setEmailError] = useState("");

  const [firstName, setFirstName] = useState("");
  const [firstNameIsEmpty, setFirstNameIsEmpty] = useState(false);
  const [firstNameError, setFirstNameError] = useState("");

  const [lastName, setLastName] = useState("");
  const [lastNameIsEmpty, setLastNameIsEmpty] = useState(false);
  const [lastNameError, setLastNameError] = useState("");

  const [password, setPassword] = useState("");
  const [passwordIsEmpty, setPasswordIsEmpty] = useState(false);
  const [password1Error, setPassword1Error] = useState("");

  const [password2, setPassword2] = useState("");
  const [password2IsEmpty, setPassword2IsEmpty] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const [companyName, setCompanyName] = useState("");
  const [companyNameIsEmpty, setCompanyNameIsEmpty] = useState(false);
  const [companyNameError, setCompanyNameError] = useState("");

  const [companySize, setCompanySize] = useState();
  const [companySizIsEmpty, setCompanySizeIsEmpty] = useState(false);
  const [companySizeError, setCompanySizeError] = useState("");

  const [industry, setIndustry] = useState("");
  const [industryIsEmpty, setIndustryIsEmpty] = useState(false);

  const [location, setLocation] = useState("");
  const [locations, setLocations] = useState(["UK", "United States"]);

  const [disableBtn, setDisableBtn] = useState(true);
  const [btnText, setBntText] = useState("Continue");
  const [displaySucessModal, setDisplaySuccessModal] = useState(false);

  const [digitValue, setDigitValue] = useState("");

  function resetFirstPageValues() {
    setEmailError("");
    setFirstNameError("");
    setLastNameError("");
    setPassword1Error("");
    setPasswordError("");
  }

  // delete later
  console.log(setDisplayPlan);

  const [clientSecret, setClientSecret] = useState<string>("");

  useEffect(() => {
    if (clientSecret === "") {
      createPaymentIntent(
        userEmail,
        "Louis",
        "ededet",
        router.query.selectedPackage,
        false,
        ""
      ).then((res) => {
        setClientSecret(res.data.clientSecrete);
      });
    }
  });

  // louis
  useEffect(() => {
    if (accountIsVerified) {
      setCurrentTab(4);
      setDisableBtn(true);
      setBntText("Pay");
    }
  }, [accountIsVerified]);

  const checkInputFilds = () => {
    if (currentTab === 1) {
      resetFirstPageValues();
      setDisableBtn(
        !(
          email !== "" &&
          firstName !== "" &&
          lastName !== "" &&
          password !== "" &&
          password2 !== ""
        )
      );
    } else if (currentTab === 2) {
      const focusedElement = document.activeElement;

      if (focusedElement?.id.includes("industryValuedropdownValue")) {
        document.getElementById("industryValue")?.focus();
      }
      if (focusedElement?.id.includes("locationValuedropdownValue")) {
        document.getElementById("locationValue")?.focus();
      }

      setDisableBtn(
        !(
          companyName !== "" &&
          location !== "" &&
          Number(companySize).toString() !== "" &&
          //  companySize !== "" &&
          industry !== ""
        )
      );
    }
  };

  const handleInputChanges = () => {
    checkInputFilds();
  };

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  useEffect(() => {
    if (window.Tawk_API) {
      window.Tawk_API.hideWidget();
    }
    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  useEffect(() => {
    const lOption: string[] = [];
    let countryData: any;
    getCountryData().then((countryData2) => {
      setLocation(countryData2?.data[0]?.country);
      countryData = countryData2;

      countryData.data.forEach((cData: any) => {
        lOption.push(cData?.country);
      });
      setLocations(lOption);
    });
  }, []);

  const submitDetails = () => {
    if (currentTab === 1) {
      if (validateEmail(email)) {
        setEmailError("");
        if (password === password2) {
          if (passwordValidation(password)) {
            setDisableBtn(true);
            setBntText("Processing...");
            checkTenantEmail(email).then((tenantResponse) => {
              // setDisableBtn(false);
              setBntText("Continue");
              if (tenantResponse.data.message === "email exist") {
                setEmailError("This Email already exist...");
              } else if (
                tenantResponse.data.message === "email exist But not Activated"
              ) {
                setEmailError("Email exist. Please activate account");
                setCompanyName(tenantResponse.data.companyName);
                setInterval(() => {
                  setCurrentTab(3);
                }, 3000);
              } else if (
                tenantResponse.data.message === "email does not exist"
              ) {
                setEmailError("");
                setPasswordError("");
                setCurrentTab(currentTab + 1);
              }
            });
          } else {
            setPasswordError(
              "Password must be greater than 8 characters, it must contain at least one uppercase and one special character"
            );
          }
        } else {
          setPasswordError("Password doesn't match");
        }
      } else {
        setEmailError("Invalid Email address");
      }
    } else if (currentTab === 2) {
      setDisableBtn(true);
      setBntText("Processing...");
      setCompanyNameError("");
      createNewTenantTrial(
        firstName,
        lastName,
        email,
        true,
        password,
        companyName,
        Number(companySize),
        industry,
        location
      ).then((response) => {
        if (response.data?.status === "Company name already exist") {
          setCompanyNameError("Company Name Already Exist..");
          setBntText("Continue");
          setDisableBtn(false);
        } else if (response.data.status === "Email  already exist") {
          setEmailError("This email already exist");
          setBntText("Continue");
          setCurrentTab(1);
        } else if (response.data.status === "success") {
          setDisableBtn(true);
          setBntText("Verify");
          setDigitValue(response.data.value);
          setCurrentTab(currentTab + 1);
          setDisableBtn(true);
        } else {
          setBntText("Continue");
          setDisableBtn(false);
        }
      });
    }
  };

  const validateNextScreen = () => {
    resetFirstPageValues();
    if (currentTab === 1) {
      if (email === "") {
        setEmailError("Email is required");
      } else if (firstName === "") {
        setFirstNameError("First name is required");
      } else if (lastName === "") {
        setLastNameError("Last name is required");
      } else if (password === "") {
        setPassword1Error("Password is required");
      } else if (password2 === "") {
        setPasswordError("Password is required");
      } else {
        submitDetails();
      }
    } else if (currentTab === 2) {
      if (companyName === "") {
        setCompanyNameError("Company Name is required");
      } else if (companySize === "") {
        setCompanySizeError("Company Size is required");
      } else {
        submitDetails();
      }
    }
  };

  useEffect(() => {
    const element = document.getElementById("landing-page-nav");
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [displayPlan, currentTab]);

  return (
    <div
      className={styles.frame}
      onKeyDown={(e) => {
        if ((e.code === "Enter" || e.charCode === 13) && disableBtn === false) {
          validateNextScreen();
        } else {
          console.log("");
        }
      }}
      tabIndex={0}
      role="button"
      onKeyPress={() => {}}
    >
      <LandingPageNavArea showDesktopMenu={false} />

      <div className={styles.middlePane}>
        {displaySucessModal && (
          <CreateAccountSuccessModal
            closeModal={setDisplaySuccessModal}
            variant={"create account"}
            userEmail={email}
            userPassword={password}
            companyName={companyName}
          />
        )}
        <div
          className={`${styles.accountFrame}  ${
            displayPlan ? "pt-5 w-[58%]" : " pt-14 w-4/6"
          }`}
        >
          {!displayPlan && (
            <SignupPageNavMenu
              currentTab={currentTab}
              isMobile={isMobile}
              component={"sign-up"}
              setCurrentTab={setCurrentTab}
              disableBtn={disableBtn}
              checkInputFilds={validateNextScreen}
            />
          )}

          <div className={styles.contentArea}>
            <input type="hidden" id="page-digit" value={digitValue} />
            <div className="w-full flex justify-center">
              <div className={styles.innerContentArea}>
                <div className="w-full font-medium text-3xl phone:text-center flex justify-center text-[#262626]">
                  {displayPlan
                    ? "Choose a Sign Up Plan"
                    : currentTab === 1
                    ? "Create your account"
                    : currentTab === 2
                    ? "Company Set up"
                    : currentTab === 3
                    ? "Account Verification"
                    : currentTab === 4
                    ? "Payment"
                    : null}
                </div>
                <div className="w-full flex justify-center text-center text-[#555555]">
                  {displayPlan
                    ? "Perfect plan that aligns with your budget and goals, designed to maximize value and scalability for your organization."
                    : currentTab === 1
                    ? "Sign up now and unlock full access to our platform."
                    : currentTab === 2
                    ? "Choose your domain and  Specifies"
                    : currentTab === 3
                    ? `Enter the 6-digit code sent to [${email}]`
                    : currentTab === 4
                    ? "Make Payment"
                    : null}
                </div>
                {displayPlan ? (
                  <div className="w-full" />
                ) : currentTab === 1 ? (
                  <CreateAccount
                    email={email}
                    setEmail={setEmail}
                    emailIsEmpty={emailIsEmpty}
                    setEmailIsEmpty={setEmailIsEmpty}
                    emailError={emailError}
                    firstName={firstName}
                    setFirstName={setFirstName}
                    firstNameIsEmpty={firstNameIsEmpty}
                    setFirstNameIsEmpty={setFirstNameIsEmpty}
                    lastName={lastName}
                    setLastName={setLastName}
                    lastNameIsEmpty={lastNameIsEmpty}
                    setLastNameIsEmpty={setLastNameIsEmpty}
                    password={password}
                    setPassword={setPassword}
                    passwordIsEmpty={passwordIsEmpty}
                    setPasswordIsEmpty={setPasswordIsEmpty}
                    password2={password2}
                    setPassword2={setPassword2}
                    password2IsEmpty={password2IsEmpty}
                    setPassword2IsEmpty={setPassword2IsEmpty}
                    passwordError={passwordError}
                    handleInputChanges={handleInputChanges}
                    firstNameError={firstNameError}
                    lastNameError={lastNameError}
                    password1Error={password1Error}
                  />
                ) : currentTab === 2 ? (
                  <CompanySetUp
                    companyName={companyName}
                    setCompanyName={setCompanyName}
                    companyNameIsEmpty={companyNameIsEmpty}
                    setCompanyNameIsEmpty={setCompanyNameIsEmpty}
                    companySize={companySize}
                    setCompanySize={setCompanySize}
                    companySizIsEmpty={companySizIsEmpty}
                    setCompanySizeIsEmpty={setCompanySizeIsEmpty}
                    industry={industry}
                    setIndustry={setIndustry}
                    industryIsEmpty={industryIsEmpty}
                    setIndustryIsEmpty={setIndustryIsEmpty}
                    handleInputChanges={handleInputChanges}
                    industryOption={industryOption}
                    companyNameError={companyNameError}
                    companySizeError={companySizeError}
                    setLocation={setLocation}
                    locations={locations}
                    location={location}
                  />
                ) : currentTab === 3 ? (
                  <AccountVerification
                    setDisableBtn={setDisableBtn}
                    setBntText={setBntText}
                    email={email}
                    companyName={companyName}
                    // setDisplaySuccessModal={setDisplaySuccessModal}
                    setDisplaySuccessModal={setAccountIsVerified} // louis
                  />
                ) : currentTab === 4 ? (
                  <div>
                    <div>
                      {" "}
                      <div className="font-medium text-2xl text-black800">
                        Confirm Your Plan Setup with Payment!
                      </div>
                    </div>
                    <div>
                      <div className="text-black600 text-sm">
                        Pay to activate your account and start delivering
                        impactful learning experiences.
                      </div>
                    </div>
                    <div className="w-full">
                      {clientSecret === "" ? (
                        <Loading loadingState="" />
                      ) : (
                        <div />
                      )}
                      {clientSecret && (
                        <Elements stripe={stripePromise}>
                          <PaymentForm
                            cost={40}
                            period="monthly"
                            clientSecret={clientSecret}
                            firstName={firstName}
                            surname={lastName}
                            email={email}
                            getPaymentStatus={() => {}}
                            handleClick={() => {}}
                          />
                        </Elements>
                      )}
                    </div>
                  </div>
                ) : null}

                {!displayPlan && (
                  <div className="w-full flex flex-col mt-10">
                    <Button
                      variant="landing-primary2"
                      disabled={disableBtn}
                      onClick={() => {
                        submitDetails();
                        // if(currentTab<3){
                        //   setCurrentTab(currentTab+1)
                        // }
                      }}
                      id="sign-up-trial-account"
                    >
                      <p className="w-full h-full py-6 flex items-center justify-center">
                        {btnText === "Verifying Code..." ? (
                          <img
                            src="/images/loading4.gif"
                            alt="loading"
                            className="w-12 h-10"
                          />
                        ) : (
                          ""
                        )}
                        {
                          btnText
                          // currentTab === 3 ? "Verify" : "Continue"
                        }
                      </p>
                    </Button>

                    {currentTab === 1 && (
                      <div className="text-[#262626] mt-4 w-full flex justify-center">
                        Already have an account?
                        <span
                          tabIndex={0}
                          onKeyDown={() => {}}
                          role="button"
                          className="text-[#4856DD] ml-4 cursor-pointer"
                          onClick={() => {
                            router.push("/admin-portal/onboarding/sign-in");
                          }}
                        >
                          Sign in
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <AdminOnboardingBottomArea />
    </div>
  );
}

export default SignUpBackground;
