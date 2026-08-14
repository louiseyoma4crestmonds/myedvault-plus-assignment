import { useRef, useEffect, useState } from "react";
import { useOnClickOutside } from "usehooks-ts";
import { emailUserPassword } from "src/pages/api/user/admin";
import { getSessionDetails } from "src/pages/api/user";
import Button from "src/Candidate/atoms/Button";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import CloseButton from "@/admin/atoms/CloseButton";
import ButtonText from "@/sharedComponents/atoms/ButtonText";
import styles from "./PasswordReset.module.css";
import ProcessSuccessfulModal from "../../atoms/ProcessSuccessfulModal";

type PasswordResetProps = {
  closePasswordReset: (arg: boolean) => void;
  userEmail: string;
};

function PasswordReset(props: PasswordResetProps): JSX.Element {
  const { closePasswordReset, userEmail } = props;
  const [token, setToken] = useState<string>();
  const [showSuccessfulModal, setShowSuccessfulModal] = useState(false);
  const [showLoadingSpinner, setShowLoadingSpinner] = useState(false);

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    closePasswordReset(false);
  });

  useEffect(() => {
    if (token === undefined) {
      getSessionDetails().then((response: any) => {
        setToken(response?.user.user.token.token.userData.data[0].token);
      });
    }
  });

  return (
    <div className={styles.frame} ref={outerFrame}>
      <div className="w-full flex justify-end">
        <CloseButton
          onclick={() => {
            closePasswordReset(false);
          }}
        />
      </div>
      <div className="space-y-6">
        <div className="w-full flex justify-center">
          <svg
            width="97"
            height="96"
            viewBox="0 0 97 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M60.5 8.5C61.8639 8.5 63 9.63614 63 11V16.5H72.5C81.0639 16.5 88 23.4361 88 32V64C88 72.5639 81.0639 79.5 72.5 79.5H63V85C63 86.3639 61.8639 87.5 60.5 87.5C59.1361 87.5 58 86.3639 58 85V11C58 9.63614 59.1361 8.5 60.5 8.5Z"
              fill="#4856DD"
              stroke="#4856DD"
            />
            <path
              d="M26.5 16.5H46.5C48.4239 16.5 50 18.0761 50 20V76C50 77.9239 48.4239 79.5 46.5 79.5H26.5C17.9361 79.5 11 72.5639 11 64V32C11 23.4361 17.9361 16.5 26.5 16.5ZM26.4932 44.6182C25.5338 43.7715 24.2208 43.3534 22.8857 43.541L22.5996 43.5898C22.324 43.6377 22.0544 43.7283 21.791 43.8564C21.5143 43.952 21.2446 44.0889 20.9824 44.2637L20.9648 44.2764L20.9473 44.29C20.8474 44.3699 20.7473 44.4494 20.6475 44.5293C20.5475 44.6093 20.4477 44.6895 20.3477 44.7695L20.3203 44.791L20.2969 44.8164C19.495 45.6629 19 46.8237 19 48C19 48.5696 19.0875 49.1576 19.3184 49.7119L19.3252 49.7285L19.333 49.7432C19.5882 50.2535 19.8915 50.7341 20.2881 51.1748L20.3057 51.1943L20.3252 51.2119C20.7657 51.6084 21.2541 51.9191 21.7881 52.1416C22.3191 52.3628 22.9043 52.5 23.5 52.5C24.0957 52.5 24.6809 52.3628 25.2119 52.1416C25.7459 51.9191 26.2343 51.6084 26.6748 51.2119L26.6943 51.1943L26.7119 51.1748C27.1084 50.7343 27.4191 50.2459 27.6416 49.7119C27.8628 49.1809 28 48.5957 28 48C28 46.8237 27.505 45.6629 26.7031 44.8164L26.6934 44.8066L26.4932 44.6182ZM40.6885 44.8018C38.977 43.1355 35.9844 43.1289 34.3066 44.8066L34.2969 44.8154L34.2881 44.8252C33.9032 45.2529 33.5861 45.7013 33.3584 46.2881C33.1372 46.8191 33 47.4043 33 48C33 49.2077 33.4494 50.3361 34.3066 51.1934L34.3154 51.2031L34.3252 51.2119C34.7657 51.6084 35.2541 51.9191 35.7881 52.1416C36.3191 52.3628 36.9043 52.5 37.5 52.5C38.0957 52.5 38.6809 52.3628 39.2119 52.1416C39.7459 51.9191 40.2343 51.6084 40.6748 51.2119L40.6943 51.1943L40.7119 51.1748C41.1084 50.7343 41.4191 50.2459 41.6416 49.7119C41.8628 49.1809 42 48.5957 42 48C42 46.8237 41.505 45.6629 40.7031 44.8164L40.6963 44.8086L40.6885 44.8018Z"
              fill="#4856DD"
              stroke="#4856DD"
            />
          </svg>
        </div>

        <div className="flex flex-col place-content-center">
          <div className="self-center w-4/6 space-y-8">
            <div className="w-full text-bold flex justify-center  text-2xl  text-center">
              Are you sure you want to reset the password for this user?
            </div>

            <div className="w-full text-center text-xl text-blue500">
              {userEmail}
            </div>

            <div className="w-full   text-xl text-center text-[#555555]">
              A new, temporary password will be generated and sent to their
              registered email address.
            </div>
          </div>
        </div>

        <div className="flex flex-row place-content-center gap-x-4 phone:flex-col phone:flex-col-reverse gap-y-0 phone:gap-y-4">
          <div>
            <Button
              id="cancelPasswordResetButton"
              onClick={() => {
                closePasswordReset(false);
              }}
              variant="secondaryBlue500"
              width="full"
            >
              <ButtonText>No, Cancel</ButtonText>
            </Button>
          </div>
          <div>
            <Button
              id="resetPasswordButton"
              onClick={() => {
                if (token) {
                  setShowLoadingSpinner(true);
                  emailUserPassword(token, userEmail).then((response: any) => {
                    if (response.data.status === 200) {
                      setShowLoadingSpinner(false);
                      setShowSuccessfulModal(true);
                      setTimeout(() => {
                        setShowSuccessfulModal(false);
                        closePasswordReset(false);
                      }, 1000);
                    }
                  });
                }
              }}
              variant="primaryBlue500"
              width="full"
            >
              <ButtonText>Yes, Reset</ButtonText>
            </Button>
          </div>
        </div>
      </div>

      {showSuccessfulModal && (
        <ProcessSuccessfulModal
          closeModal={() => {
            setShowSuccessfulModal(false);
          }}
          action={"Saved"}
          changesUpdate
        />
      )}
      {showLoadingSpinner && <LoadingSpinner />}
    </div>
  );
}

export default PasswordReset;
