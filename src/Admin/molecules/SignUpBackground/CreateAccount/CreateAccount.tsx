// import { useRouter } from "next/router";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import styles from "./CreateAccount.module.css";

export type CreateAccountProps = {
  email: string;
  setEmail: (arg: string) => void;
  emailIsEmpty: boolean;
  emailError: string;
  setEmailIsEmpty: (arg: boolean) => void;

  firstName: string;
  setFirstName: (arg: string) => void;
  firstNameIsEmpty: boolean;
  setFirstNameIsEmpty: (arg: boolean) => void;

  lastName: string;
  setLastName: (arg: string) => void;
  lastNameIsEmpty: boolean;
  setLastNameIsEmpty: (arg: boolean) => void;

  password: string;
  setPassword: (arg: string) => void;
  passwordIsEmpty: boolean;
  setPasswordIsEmpty: (arg: boolean) => void;

  password2: string;
  setPassword2: (arg: string) => void;
  password2IsEmpty: boolean;
  setPassword2IsEmpty: (arg: boolean) => void;
  passwordError: string;

  handleInputChanges: () => void;

  firstNameError: string;
  lastNameError: string;
  password1Error: string;
};

function CreateAccount(props: CreateAccountProps): JSX.Element {
  // const router = useRouter();

  const {
    email,
    setEmail,
    emailIsEmpty,
    emailError,
    setEmailIsEmpty,

    firstName,
    setFirstName,
    firstNameIsEmpty,
    setFirstNameIsEmpty,

    lastName,
    setLastName,
    lastNameIsEmpty,
    setLastNameIsEmpty,

    password,
    setPassword,
    passwordIsEmpty,
    setPasswordIsEmpty,

    password2,
    setPassword2,
    password2IsEmpty,
    setPassword2IsEmpty,
    passwordError,
    handleInputChanges,
    firstNameError,
    lastNameError,
    password1Error,
  } = props;
  console.log(
    setEmailIsEmpty,
    setFirstNameIsEmpty,
    setLastNameIsEmpty,
    setPasswordIsEmpty,
    setPassword2IsEmpty
  );

  return (
    <div className={styles.frame}>
      <div className="w-full mt-10 flex flex-col gap-y-5">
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
              variant="text"
              height="medium"
              width="full"
              getInputedValue={setFirstName}
              value={firstName}
              label="First Name"
              required
              isEmpty={firstNameIsEmpty}
              actionCallBack={handleInputChanges}
              placeholder="e.g Felix"
              id="firstNameValue"
              errMsg={firstNameError}
            />
          </div>
          <div className="w-1/2 phone:w-full">
            <CrestAgileInput
              variant="text"
              height="medium"
              width="full"
              getInputedValue={setLastName}
              value={lastName}
              label="Last Name"
              required
              isEmpty={lastNameIsEmpty}
              actionCallBack={handleInputChanges}
              placeholder="e.g Felix"
              id="lastNameValue"
              errMsg={lastNameError}
            />
          </div>
        </div>

        <div className="w-full">
          <CrestAgileInput
            variant="password"
            height="medium"
            width="full"
            getInputedValue={setPassword}
            value={password}
            label="Password"
            required
            isEmpty={passwordIsEmpty}
            actionCallBack={handleInputChanges}
            placeholder="********************"
            id="passwordValue"
            errMsg={password1Error}
          />
        </div>

        <div className="w-full">
          <CrestAgileInput
            variant="password"
            height="medium"
            width="full"
            getInputedValue={setPassword2}
            value={password2}
            label="Re-enter Password"
            required
            isEmpty={password2IsEmpty}
            actionCallBack={handleInputChanges}
            placeholder="********************"
            id="password2Value"
            errMsg={passwordError}
          />
        </div>
      </div>
    </div>
  );
}

export default CreateAccount;
