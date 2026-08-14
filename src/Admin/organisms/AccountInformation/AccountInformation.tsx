import Button from "src/Candidate/atoms/Button";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import {
  checkTenantEmail,
  createTenantRootUser,
  getMinifiedUser,
  updateUnactivatedRootUser,
} from "src/pages/api/user";
import styles from "./AccountInformation.module.css";

function AccountInformation(): JSX.Element {
  const router = useRouter();
  const [showSaveButton, setShowSaveButton] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [selectedPackage, setSelectedPackage] = useState<any>("");
  const [emailError, setEmailError] = useState<string>("");
  const [emptyEmail, setEmptyEmail] = useState<boolean>(false);

  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");

  useEffect(() => {
    const localStorageEmail = localStorage.getItem("email");
    const localStorageSelectedPackage = localStorage.getItem("selectedPackage");
    setEmail(localStorageEmail ?? "");
    setSelectedPackage(localStorageSelectedPackage ?? "");
    if (localStorageEmail !== null) {
      try {
        getMinifiedUser(localStorageEmail)
          .then((response: any) => {
            setFirstName(response?.data?.data?.first_name);
            setLastName(response?.data?.data?.last_name);
          })
          .catch();
      } catch (error) {
        console.log(error);
      }
    }
  }, []);

  useEffect(() => {
    if (
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) === false &&
      email.length > 0
    ) {
      setEmailError("Invalid Email");
    } else {
      setEmailError("");
    }

    if (
      email !== "" &&
      firstName !== "" &&
      lastName !== "" &&
      password !== "" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
      confirmPassword &&
      password === confirmPassword
    ) {
      setShowSaveButton(true);
    } else {
      setShowSaveButton(false);
    }
  }, [email, firstName, lastName, password, confirmPassword]);

  function handleSubmit() {
    setShowSaveButton(false);
    if (email === "" || undefined) {
      setEmptyEmail(true);
      setEmailError("Email is required");
    } else {
      checkTenantEmail(email).then((tenantResponse) => {
        if (tenantResponse.data.message === "email exist") {
          setEmailError("This Email already exist...");
          getMinifiedUser(email).then((response: any) => {
            setFirstName(response.data.data.first_name);
            setLastName(response.data.data.last_name);
          });
          setTimeout(() => {
            router.push({
              pathname: "/admin-portal/onboarding/sign-in",
              query: { email: email },
            });
          }, 3000);
        } else if (
          tenantResponse.data.message === "email exist But not Activated"
        ) {
          setEmailError("");
          updateUnactivatedRootUser(email, password, selectedPackage);
          getMinifiedUser(email).then((response: any) => {
            setFirstName(response.data.data.first_name);
            setLastName(response.data.data.last_name);
          });
          setTimeout(() => {
            router.push({
              pathname: "/subscription/company-setup",
              query: { email: email },
            });
          }, 3000);
        } else if (tenantResponse.data.message === "email does not exist") {
          setEmailError("");
          createTenantRootUser(
            firstName,
            lastName,
            email,
            false,
            password,
            selectedPackage
          ).then((response: any) => {
            if (response?.data?.code === 200) {
              router.push({
                pathname: "/subscription/company-setup",
                query: { email: email },
              });
            }
          });
        }
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);
      });
    }
  }

  return (
    <div className={styles.frame}>
      <div className="text-center ">
        <div className="text-4xl font-medium">Create your account</div>
        <div className="text-base font-normal text-black600">
          Sign up now and unlock full access to our platform.
        </div>
      </div>
      <div className="w-full mt-10 flex flex-col gap-y-5">
        <CrestAgileInput
          variant="text"
          height="medium"
          width="full"
          getInputedValue={setEmail}
          value={email}
          label="Email Address"
          required
          isEmpty={emptyEmail}
          placeholder="Email"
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
              placeholder="e.g Felix"
              id="firstNameValue"
              errMsg={""}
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
              placeholder="e.g Felix"
              id="lastNameValue"
              errMsg={""}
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
            placeholder="********************"
            id="passwordValue"
            errMsg={""}
          />
        </div>

        <div className="w-full">
          <CrestAgileInput
            variant="password"
            height="medium"
            width="full"
            getInputedValue={setConfirmPassword}
            value={confirmPassword}
            label="Re-enter Password"
            required
            placeholder="********************"
            id="password2Value"
            errMsg={
              password !== confirmPassword && confirmPassword.length > 0
                ? "Password does't match"
                : ""
            }
          />
        </div>
      </div>
      <div className={showSaveButton ? "" : "pointer-events-none opacity-40"}>
        <Button
          onClick={() => {
            handleSubmit();
          }}
          width="full"
          variant="primaryBlue500"
        >
          <div className="w-full text-center">Continue</div>
        </Button>
      </div>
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
    </div>
  );
}

export default AccountInformation;
