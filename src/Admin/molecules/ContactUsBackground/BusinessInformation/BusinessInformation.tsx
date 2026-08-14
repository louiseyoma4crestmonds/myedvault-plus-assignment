import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import styles from "./BusinessInformation.module.css";

export type BusinessInformationProps = {
  businessName: string;
  setBusinessName: (arg: string) => void;
  businessNameIsEmpty: boolean;
  setBusinessNameIsEmpty: (arg: boolean) => void;

  companySize: string;
  setCompanySize: (arg: string) => void;
  companySizIsEmpty: boolean;
  setCompanySizeIsEmpty: (arg: boolean) => void;

  industry: string;
  setIndustry: (arg: string) => void;
  industryIsEmpty: boolean;
  setIndustryIsEmpty: (arg: boolean) => void;

  additionalInformation: string;
  setAdditionalInformation: (arg: string) => void;
  additionalInformationIsEmpty: boolean;
  setAdditionalInformationIsEmpty: (arg: boolean) => void;

  handleInputChanges: () => void;
  industryOption: string[];
  companyNameError: string;
  companySizeError: string;
  industryError: string;
};

function BusinessInformation(props: BusinessInformationProps): JSX.Element {
  const {
    businessName,
    setBusinessName,
    businessNameIsEmpty,
    setBusinessNameIsEmpty,

    companySize,
    setCompanySize,
    companySizIsEmpty,
    setCompanySizeIsEmpty,

    industry,
    setIndustry,
    industryIsEmpty,
    setIndustryIsEmpty,

    additionalInformation,
    setAdditionalInformation,
    additionalInformationIsEmpty,
    setAdditionalInformationIsEmpty,

    handleInputChanges,
    industryOption,
    companyNameError,
    companySizeError,
    industryError,
  } = props;

  console.log(
    additionalInformationIsEmpty,
    setAdditionalInformationIsEmpty,
    setIndustryIsEmpty,
    setBusinessNameIsEmpty,
    setCompanySizeIsEmpty
  );

  return (
    <div className={styles.frame}>
      <div className="w-full mt-6 flex flex-col gap-y-6">
        <CrestAgileInput
          variant="text"
          height="medium"
          width="full"
          getInputedValue={setBusinessName}
          value={businessName}
          label="Business Name"
          required
          isEmpty={businessNameIsEmpty}
          actionCallBack={handleInputChanges}
          placeholder="e.g Your Business Name"
          id="businessNameValue"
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
              selectOptions={industryOption}
              label="Industry"
              required
              isEmpty={industryIsEmpty}
              actionCallBack={handleInputChanges}
              placeholder="e.g IT & IT Consulting"
              id="industryValue"
              errMsg={industryError}
              showSearch
            />
          </div>
        </div>

        <div>
          <CrestAgileInput
            textLimit={255}
            label="Additional Information"
            placeholder="Type here..."
            value={additionalInformation}
            getInputedValue={setAdditionalInformation}
            variant="textarea"
            required={false}
            width="full"
            height="small"
            id="additional-information-data"
          />
        </div>
      </div>
    </div>
  );
}

export default BusinessInformation;
