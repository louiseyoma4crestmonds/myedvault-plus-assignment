import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import styles from "./Consultation.module.css";

export type ConsultationProps = {
  email: string;
  setEmail: (arg: string) => void;
  emailIsEmpty: boolean;
  setEmailIsEmpty: (arg: boolean) => void;

  location: string;
  setLocation: (arg: string) => void;
  locationIsEmpty: boolean;
  setLocationIsEmpty: (arg: boolean) => void;

  phone: string;
  setPhone: (arg: string) => void;
  phoneIsEmpty: boolean;
  setPhoneIsEmpty: (arg: boolean) => void;

  preferedDate: string;
  setPreferedDate: (arg: string) => void;
  preferedDateIsEmpty: boolean;
  setPPreferedDateIsEmpty: (arg: boolean) => void;

  preferedTime: string;
  setPreferedTime: (arg: string) => void;
  preferedTimeIsEmpty: boolean;
  setPreferedTimeIsEmpty: (arg: boolean) => void;

  topicDicuss: string;
  setTopicDiscuss: (arg: string) => void;
  topicDiscussIsEmpty: boolean;
  setTopicDiscussIsEmpty: (arg: boolean) => void;
  handleInputChanges: (arg?: any) => void;
  emailError: string;
  locationError: string;
  phoneError: string;
  preferedDateError: string;
  preferedTimeError: string;
  countryCode: number;
  locationOption: string[];
};

function Consultation(props: ConsultationProps): JSX.Element {
  const {
    email,
    setEmail,
    emailIsEmpty,
    setEmailIsEmpty,

    location,
    setLocation,
    locationIsEmpty,
    setLocationIsEmpty,

    phone,
    setPhone,
    phoneIsEmpty,
    setPhoneIsEmpty,

    preferedDate,
    setPreferedDate,
    preferedDateIsEmpty,
    setPPreferedDateIsEmpty,

    preferedTime,
    setPreferedTime,
    preferedTimeIsEmpty,
    setPreferedTimeIsEmpty,

    topicDicuss,
    setTopicDiscuss,
    topicDiscussIsEmpty,
    setTopicDiscussIsEmpty,
    handleInputChanges,

    emailError,
    locationError,
    phoneError,
    preferedDateError,
    preferedTimeError,
    countryCode,
    locationOption,
  } = props;

  console.log(
    setTopicDiscussIsEmpty,
    setEmailIsEmpty,
    setPhoneIsEmpty,
    setPPreferedDateIsEmpty,
    setPreferedTimeIsEmpty,
    setLocationIsEmpty
  );

  return (
    <div className={styles.frame}>
      <div className="w-full mt-10 flex flex-col gap-y-6">
        <CrestAgileInput
          variant="text"
          height="medium"
          width="full"
          getInputedValue={setEmail}
          value={email}
          label="Email Address"
          required
          isEmpty={emailIsEmpty}
          actionCallBack={handleInputChanges}
          placeholder="Placeholder input"
          id="emailValue"
          errMsg={emailError}
        />

        <div className="w-full flex gap-x-4 phone:gap-y-6 phone:flex-col">
          <div className="w-1/2 phone:w-full">
            <CrestAgileInput
              variant="select"
              height="medium"
              width="full"
              getInputedValue={setLocation}
              value={location}
              label="Location"
              required
              isEmpty={locationIsEmpty}
              selectOptions={locationOption}
              actionCallBack={handleInputChanges}
              placeholder="e.g Nigeria"
              id="locationValue"
              errMsg={locationError}
              showSearch
            />
          </div>
          <div className="w-1/2 phone:w-full">
            <CrestAgileInput
              variant="phone"
              height="medium"
              width="full"
              getInputedValue={setPhone}
              value={phone}
              label="Phone Number"
              required
              isEmpty={phoneIsEmpty}
              actionCallBack={handleInputChanges}
              placeholder=".................."
              id="phoneValue"
              countryCode={countryCode}
              errMsg={phoneError}
            />
          </div>
        </div>
        <div className="w-full flex gap-x-4 phone:gap-y-6 phone:flex-col">
          <div className="w-1/2 phone:w-full">
            <CrestAgileInput
              variant="date"
              height="large"
              width="full"
              getInputedValue={setPreferedDate}
              value={preferedDate}
              label="Prefered Date"
              required
              isEmpty={preferedDateIsEmpty}
              actionCallBack={handleInputChanges}
              placeholder="e.g 12/12/2024"
              id="dateValue"
              errMsg={preferedDateError}
            />
          </div>
          <div className="w-1/2 phone:w-full">
            <CrestAgileInput
              variant="time"
              height="large"
              width="full"
              getInputedValue={setPreferedTime}
              value={preferedTime}
              label="Prefered Time"
              required
              isEmpty={preferedTimeIsEmpty}
              actionCallBack={handleInputChanges}
              placeholder="e.g 12:30 PM"
              id="timeValue"
              errMsg={preferedTimeError}
            />
          </div>
        </div>

        <div className="w-full phone:w-full">
          <CrestAgileInput
            variant="textarea"
            height="medium"
            width="full"
            getInputedValue={setTopicDiscuss}
            value={topicDicuss}
            label="What to discuss (Optional)"
            required={false}
            isEmpty={topicDiscussIsEmpty}
            placeholder="Type here"
            id="topicValue"
          />
        </div>
      </div>
    </div>
  );
}

export default Consultation;
