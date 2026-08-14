import { useEffect, useState } from "react";
import Button from "@/admin/atoms/Button";
import { getCountryData, scheduleMeeting } from "src/pages/api/user";
import { industryOption } from "@/sharedComponents/AppData/sharedData";
import LandingPageNavArea from "../LandingPageComponents/LandingPageNavArea";
import SignupPageNavMenu from "../SignupPageNavMenu";
import AdminOnboardingBottomArea from "../AdminOnboardingBottomArea";
import ScheduleMeetingModal from "../SignUpBackground/ScheduleMeetingModal";
import BusinessInformation from "./BusinessInformation";
import Consultation from "./Consultation";
import ContactUsSuccessModal from "./CreateAccountSuccessModal";
import { ModelType } from "./CreateAccountSuccessModal/CreateAccountSuccessModal";

import styles from "./ContactUsBackground.module.css";

function ContactUsBackground(): JSX.Element {
  const [currentTab, setCurrentTab] = useState(1);
  const [disableBtn, setDisableBtn] = useState(true);
  const [companyName, setCompanyName] = useState("");
  const [companyNameIsEmpty, setCompanyNameIsEmpty] = useState(false);
  const [companyNameError, setCompanyNameError] = useState("");

  const [companySize, setCompanySize] = useState("");
  const [companySizIsEmpty, setCompanySizeIsEmpty] = useState(false);
  const [companySizeError, setCompanySizeError] = useState("");

  const [industry, setIndustry] = useState("");
  const [industryIsEmpty, setIndustryIsEmpty] = useState(false);
  const [industryError, setIndustryError] = useState("");

  const [additionalInformation, setAdditionalInformation] = useState("");
  const [additionalInformationIsEmpty, setAdditionalInformationIsEmpty] =
    useState(false);

  const [email, setEmail] = useState("");
  const [emailIsEmpty, setEmailIsEmpty] = useState(false);
  const [emailError, setEmailError] = useState("");

  const [location, setLocation] = useState("");
  const [locationIsEmpty, setLocationIsEmpty] = useState(false);
  const [locationError, setLocationError] = useState("");

  const [phone, setPhone] = useState("");
  const [phoneIsEmpty, setPhoneIsEmpty] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  const [preferedDate, setPreferedDate] = useState("");
  const [preferedDateIsEmpty, setPPreferedDateIsEmpty] = useState(false);
  const [preferedDateError, setPreferedDateError] = useState("");

  const [preferedTime, setPreferedTime] = useState("");
  const [preferedTimeIsEmpty, setPreferedTimeIsEmpty] = useState(false);
  const [preferedTimeError, setPreferedTimeError] = useState("");

  const [topicDicuss, setTopicDiscuss] = useState("");
  const [topicDiscussIsEmpty, setTopicDiscussIsEmpty] = useState(false);

  const [btnText, setBntText] = useState("Continue");

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  const [displayModal, setDisplayModal] = useState(false);
  const [displaySucessModal, setDisplaySuccessModal] = useState(false);
  const [successModalType] = useState<ModelType>("create account");

  function resetFirstPageValues() {
    setCompanyNameError("");
    setCompanySizeError("");
    setIndustryError("");
  }
  function resetSecondPageValues() {
    setEmailError("");
    setLocationError("");
    setPhoneError("");
    setPreferedDateError("");
    setPreferedTimeError("");
  }

  const checkInputFilds = () => {
    if (currentTab === 1) {
      resetFirstPageValues();
      setDisableBtn(
        !(companyName !== "" && companySize !== "" && industry !== "")
      );
    } else {
      setDisableBtn(
        !(
          (email !== "" &&
            location !== "" &&
            phone !== "" &&
            preferedDate !== "") ||
          preferedTime !== ""
        )
      );
    }
  };

  const handleInputChanges = () => {
    checkInputFilds();
  };

  const handleInputChanges2 = () => {
    checkInputFilds();
  };

  const [countryCode, setCountryCode] = useState(44);
  const [countryData, setCountryData] = useState<any>([]);
  const [countryReady, setCountryReady] = useState(false);
  const [locationOption, setLocationOption] = useState<string[]>([]);

  const loadCountryData = () => {
    const lOption: string[] = [];
    getCountryData().then((countryData2) => {
      //  console.log("countryData2", countryData2);
      setCountryCode(Number(countryData2?.data[0]?.phone_code));
      setLocation(countryData2?.data[0]?.country);
      setCountryData(countryData2);

      countryData2.data.forEach((cData: any) => {
        lOption.push(cData?.country);
      });
      setLocationOption(lOption);
      setCountryReady(true);
    });
  };

  useEffect(() => {
    if (countryReady) {
      const selectedCountry: any = countryData?.data?.filter(
        (cData: any) => cData.country === location
      );
      setCountryCode(Number(selectedCountry[0]?.phone_code));
    }
  }, [location]);

  useEffect(() => {
    if (window.Tawk_API) {
      window.Tawk_API.hideWidget();
    }
    loadCountryData();
    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  const processMeetingSchedule = () => {
    setBntText("Processing...");
    setDisableBtn(true);
    scheduleMeeting(
      companyName,
      companySize,
      industry,
      additionalInformation,
      email,
      location,
      phone,
      new Date(preferedDate).toDateString(),
      new Date(preferedTime).toLocaleTimeString(),
      preferedDate,
      preferedTime,
      topicDicuss
    ).then((meetingResponse) => {
      setBntText("Continue");
      setDisableBtn(false);
      console.log("meeting response....", meetingResponse.data.status);
      if (meetingResponse.data.status === "success") {
        setDisplayModal(true);
      }
    });
  };

  const validateNextScreen = () => {
    if (currentTab === 1) {
      resetFirstPageValues();
      if (companyName === "") {
        setCompanyNameError("This field is required");
      } else if (companySize === "") {
        setCompanySizeError("This field is required");
      } else if (industry === "") {
        setIndustryError("This field is required");
      } else {
        setBntText("Schedule a Meeting");
        setCurrentTab(currentTab + 1);
        setDisableBtn(true);
        // checkInputFilds();
      }
    } else {
      resetSecondPageValues();
      if (email === "") {
        setEmailError("Email is required");
      } else if (location === "") {
        setLocationError("This field is required");
      } else if (preferedDate === "") {
        setPreferedDateError("This field is required");
      } else if (preferedTime === "") {
        setPreferedTimeError("This field is required");
      } else {
        processMeetingSchedule();
      }
    }
  };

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
      {displaySucessModal && (
        <ContactUsSuccessModal
          closeModal={setDisplaySuccessModal}
          variant={successModalType}
          userEmail={""}
          userPassword={""}
          companyName={companyName}
        />
      )}
      {displayModal && (
        <ScheduleMeetingModal
          closeModal={setDisplayModal}
          preferedDate={preferedDate}
          preferedTime={preferedTime}
        />
      )}
      <LandingPageNavArea showDesktopMenu={false} />

      <div className={styles.middlePane}>
        <div className={`${styles.accountFrame} pt-14`}>
          <div className="w-full flex justify-center">
            <SignupPageNavMenu
              currentTab={currentTab}
              isMobile={isMobile}
              component={"contact-us"}
              setCurrentTab={setCurrentTab}
              disableBtn={disableBtn}
              checkInputFilds={validateNextScreen}
            />
          </div>

          <div className={styles.contentArea}>
            <div className={styles.innerContentArea}>
              <div className="w-full font-medium text-center text-3xl phone:text-[24px] flex justify-center text-[#262626]">
                {currentTab === 1
                  ? "Tell Us About Your Businesses"
                  : currentTab === 2
                  ? "Let's help you customize your experience"
                  : null}
              </div>
              <div className="w-full flex justify-center text-center text-[#555555]">
                {currentTab === 1
                  ? "Help us understand your requirements so we can create a plan tailored to your needs."
                  : currentTab === 2
                  ? "Schedule a quick meeting with our team to finalize your custom plan."
                  : null}
              </div>
              {currentTab === 1 ? (
                <BusinessInformation
                  businessName={companyName}
                  setBusinessName={setCompanyName}
                  businessNameIsEmpty={companyNameIsEmpty}
                  setBusinessNameIsEmpty={setCompanyNameIsEmpty}
                  companySize={companySize}
                  setCompanySize={setCompanySize}
                  companySizIsEmpty={companySizIsEmpty}
                  setCompanySizeIsEmpty={setCompanySizeIsEmpty}
                  industry={industry}
                  setIndustry={setIndustry}
                  industryIsEmpty={industryIsEmpty}
                  setIndustryIsEmpty={setIndustryIsEmpty}
                  additionalInformation={additionalInformation}
                  setAdditionalInformation={setAdditionalInformation}
                  additionalInformationIsEmpty={additionalInformationIsEmpty}
                  setAdditionalInformationIsEmpty={
                    setAdditionalInformationIsEmpty
                  }
                  handleInputChanges={handleInputChanges}
                  industryOption={industryOption}
                  companyNameError={companyNameError}
                  companySizeError={companySizeError}
                  industryError={industryError}
                />
              ) : (
                <Consultation
                  email={email}
                  setEmail={setEmail}
                  emailIsEmpty={emailIsEmpty}
                  setEmailIsEmpty={setEmailIsEmpty}
                  location={location}
                  setLocation={setLocation}
                  locationIsEmpty={locationIsEmpty}
                  setLocationIsEmpty={setLocationIsEmpty}
                  phone={phone}
                  setPhone={setPhone}
                  phoneIsEmpty={phoneIsEmpty}
                  setPhoneIsEmpty={setPhoneIsEmpty}
                  preferedDate={preferedDate}
                  setPreferedDate={setPreferedDate}
                  preferedDateIsEmpty={preferedDateIsEmpty}
                  setPPreferedDateIsEmpty={setPPreferedDateIsEmpty}
                  preferedTime={preferedTime}
                  setPreferedTime={setPreferedTime}
                  preferedTimeIsEmpty={preferedTimeIsEmpty}
                  setPreferedTimeIsEmpty={setPreferedTimeIsEmpty}
                  topicDicuss={topicDicuss}
                  setTopicDiscuss={setTopicDiscuss}
                  topicDiscussIsEmpty={topicDiscussIsEmpty}
                  setTopicDiscussIsEmpty={setTopicDiscussIsEmpty}
                  handleInputChanges={handleInputChanges2}
                  emailError={emailError}
                  locationError={locationError}
                  phoneError={phoneError}
                  preferedDateError={preferedDateError}
                  preferedTimeError={preferedTimeError}
                  countryCode={countryCode}
                  locationOption={locationOption}
                />
              )}

              <div className="w-full flex flex-col mt-10">
                <Button
                  variant="landing-primary2"
                  disabled={disableBtn}
                  onClick={() => {
                    validateNextScreen();
                  }}
                  id="submit-for-schedule"
                >
                  <p className="w-full py-6">
                    {
                      btnText
                      // currentTab === 2 ? "Schedule Meeting" : "Continue"
                    }
                  </p>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AdminOnboardingBottomArea />
    </div>
  );
}

export default ContactUsBackground;
