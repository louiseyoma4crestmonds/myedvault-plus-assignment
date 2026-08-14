import { getCountries, getTenant, updateTenant } from "src/pages/api/user";
import { useEffect, useState } from "react";
import Button from "src/Candidate/atoms/Button";
import Router from "next/router";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import { industryOption } from "@/sharedComponents/AppData/sharedData";
import styles from "./CompanyInformation.module.css";

function CompanyInformation(): JSX.Element {
  const [firstCountry, setFirstCountry] = useState("");

  const [email, setEmail] = useState(Router.query.email);

  const [companyName, setCompanyName] = useState("");
  const [duplicateCompanyError, setDuplicateCompanyError] = useState(false)
  const [companySize, setCompanySize] = useState();
  const [industry, setIndustry] = useState("");
  const [businessCountry, setBusinessCountry] = useState<any>([""]);

  useEffect(() => {
    const localStorageEmail = localStorage.getItem("email");

    if (localStorageEmail === null) {
      setEmail(Router.query.email);
    } else {
      setEmail(localStorageEmail);
    }

    try {
      getTenant(email ?? "")
        .then((response: any) => {
          if (response.data.data.name !== email) {
            setCompanyName(response.data.data.name);
          }
          setCompanySize(response.data.data.company_size);
          setIndustry(response.data.data.industry);
          setFirstCountry(response.data.data.country);
        })
        .catch();
    } catch (error) {
      console.log(error);
    }
  }, []);

  const [showSaveButton, setShowSaveButton] = useState<boolean>(false);

  useEffect(() => {
    getCountries().then((response) => {
      console.log(response.data[0]);
      setBusinessCountry(response.data);
    });
    // let countryNames:string[]=[""]
    // let appCountries:any = [""]
  }, []);

  const handleInputChanges = () => {
    const focusedElement = document.activeElement;

    if (focusedElement?.id.includes("industryValuedropdownValue")) {
      document.getElementById("industryValue")?.focus();
    }
    if (focusedElement?.id.includes("locationValuedropdownValue")) {
      document.getElementById("locationValue")?.focus();
    }
  };

  useEffect(() => {
    if (
      companyName !== "" &&
      companySize !== "" &&
      industry !== "" &&
      firstCountry !== ""
    ) {
      setShowSaveButton(true);
    } else {
      setShowSaveButton(false);
    }
  }, [companyName, companySize, industry, firstCountry]);

  function handleSubmit() {
    setShowSaveButton(false);
    updateTenant({
      email,
      companyName,
      companySize,
      industry,
      country: firstCountry,
    }).then((response: any) => {
      if(response.data.code===500){
        setDuplicateCompanyError(true)
      }
      if (response?.data?.code === 200) {
        localStorage.setItem("companyName", companyName);
        console.log("d:", response.data.tenant.is_active);
        if (response.data.tenant.is_active) {
          Router.push({
            pathname: "/subscription/payment",
            query: { email, companyName },
          });
        } else {
          Router.push({
            pathname: "/subscription/account-verification",
            query: { email, companyName },
          });
        }
      }
    });
  }

  return (
    <div className={styles.frame}>
      <div className="text-center ">
        <div className="text-4xl font-medium">Company Setup</div>
        <div className="text-base font-normal text-black600">
          Choose your domain and company specifics.
        </div>
      </div>

      <div className="w-full mt-10 flex flex-col gap-y-6">
        <CrestAgileInput
          variant="text"
          height="medium"
          width="full"
          getInputedValue={setCompanyName}
          value={companyName}
          label="Company Name"
          required
          isEmpty={false}
          actionCallBack={handleInputChanges}
          placeholder="Placeholder input"
          id="companyNameValue"
          errMsg={""}
        />
        <div className="w-full flex gap-x-4 phone:gap-y-6 phone:flex-col">
          <div className="w-1/2 phone:w-full">
            <CrestAgileInput
              variant="number"
              height="medium"
              width="full"
              getInputedValue={setCompanySize}
              value={`${companySize}`}
              label="Company Size"
              required
              isEmpty={false}
              actionCallBack={handleInputChanges}
              placeholder="e.g 123"
              id="companySizeValue"
              errMsg={""}
            />
          </div>
          <div className="w-1/2 phone:w-full">
            <CrestAgileInput
              variant="select"
              height="medium"
              width="full"
              getInputedValue={setIndustry}
              value={industry}
              label="Industry"
              selectOptions={industryOption}
              required
              isEmpty={false}
              actionCallBack={handleInputChanges}
              placeholder="e.g IT & IT Consulting"
              id="industryValue"
            />
          </div>
        </div>
        <div className="w-full">
          <CrestAgileInput
            variant="select"
            width="full"
            getInputedValue={setFirstCountry}
            selectOptions={businessCountry}
            showSearch
            placeholder="Your Country"
            label="Location"
            actionCallBack={handleInputChanges}
            value={firstCountry}
            id="locationValue"
          />
          {duplicateCompanyError?<div className="text-red500 text-sm">Company Name Already Exists</div>:null}
        </div>
        <div />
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
    </div>
  );
}

export default CompanyInformation;
