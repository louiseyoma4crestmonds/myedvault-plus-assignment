import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import styles from "./CompanySetUp.module.css";

export type CompanySetUpProps = {
  companyName: string;
  setCompanyName: (arg: string) => void;
  companyNameIsEmpty: boolean;
  setCompanyNameIsEmpty: (arg: boolean) => void;

  companySize: any;
  setCompanySize: (arg: any) => void;
  companySizIsEmpty: boolean;
  setCompanySizeIsEmpty: (arg: boolean) => void;
  setLocation: (arg: string) => void;
  industry: string;
  setIndustry: (arg: string) => void;
  industryIsEmpty: boolean;
  setIndustryIsEmpty: (arg: boolean) => void;
  handleInputChanges: () => void;
  industryOption: string[];
  locations: string[];
  location: string;
  companyNameError: string;
  companySizeError: string;
};

function CompanySetUp(props: CompanySetUpProps): JSX.Element {
  const {
    companyName,
    setCompanyName,
    companyNameIsEmpty,
    setCompanyNameIsEmpty,

    companySize,
    setCompanySize,
    setLocation,
    companySizIsEmpty,
    setCompanySizeIsEmpty,
    location,
    locations,
    industry,
    setIndustry,
    industryIsEmpty,
    setIndustryIsEmpty,
    handleInputChanges,
    industryOption,
    companyNameError,
    companySizeError,
  } = props;

  console.log(
    setIndustryIsEmpty,
    setCompanySizeIsEmpty,
    setCompanyNameIsEmpty,
    companyNameIsEmpty
  );

  return (
    <div className={styles.frame}>
      <div className="w-full mt-10 flex flex-col gap-y-6">
        <CrestAgileInput
          variant="text"
          height="medium"
          width="full"
          getInputedValue={setCompanyName}
          value={companyName}
          label="Company Name"
          required
          isEmpty={companySizIsEmpty}
          actionCallBack={handleInputChanges}
          placeholder="Placeholder input"
          id="companyNameValue"
          errMsg={companyNameError}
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
              isEmpty={companySizIsEmpty}
              actionCallBack={handleInputChanges}
              placeholder="e.g 123"
              id="companySizeValue"
              errMsg={companySizeError}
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
              isEmpty={industryIsEmpty}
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
            getInputedValue={setLocation}
            selectOptions={locations}
            showSearch
            placeholder="Your Country"
            label="Location"
            actionCallBack={handleInputChanges}
            value={location}
            id="locationValue"
          />
        </div>
        <div />
      </div>
    </div>
  );
}

export default CompanySetUp;
