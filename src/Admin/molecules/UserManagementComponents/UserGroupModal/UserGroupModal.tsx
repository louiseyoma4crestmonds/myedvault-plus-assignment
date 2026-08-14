import { useState } from "react";
import Image from "next/image";

import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import Button from "@/admin/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import { createNewUserGroup } from "src/pages/api/user";
import Backdrop from "../../Backdrop";
import styles from "./UserGroupModal.module.css";

type UserGroupModalProps = {
  setDisplayGroupModal: (arg: boolean) => void;
  callBack: () => void;
  token: string;
  availableGroup: any;
};

function UserGroupModal(props: UserGroupModalProps): JSX.Element {
  const { setDisplayGroupModal, callBack, token, availableGroup } = props;

  const [userGroup, setUserGroup] = useState("");
  const [userGroupIsEmpty, setUserGroupIsEmpty] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [displaySuccessful, setDisplaySuccessful] = useState(false);

  const handleCloseProcess = () => [];

  const createGroup = () => {
    setErrorMsg("");
    setUserGroupIsEmpty(false);
    if (userGroup === "") {
      setUserGroupIsEmpty(true);
    } else if (
      availableGroup.length > 0 &&
      availableGroup.includes(userGroup)
    ) {
      setErrorMsg("This User Group already exist");
    } else {
      setIsLoading(true);
      createNewUserGroup(userGroup, "", token).then(() => {
        setIsLoading(false);
        setDisplaySuccessful(true);
        callBack();
        setTimeout(() => {
          setDisplaySuccessful(false);
        }, 1300);
      });
    }
  };

  return (
    <Backdrop>
      <div className={styles.frame}>
        {displaySuccessful && (
          <ProcessSuccessfulModal
            closeModal={handleCloseProcess}
            action={"Saved"}
          />
        )}
        {isLoading && (
          <Backdrop>
            <LoadingState />
          </Backdrop>
        )}

        <div className="w-full flex justify-end">
          <span
            className="cursor-pointer"
            onClick={() => {
              setDisplayGroupModal(false);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={() => {}}
          >
            <Image
              src="/icons/closeButton.svg"
              width={28}
              height={28}
              alt="close button"
            />
          </span>
        </div>

        <div className="w-full px-10 mt-6">
          <div className="w-full">
            <CrestAgileInput
              variant="text"
              height="medium"
              width="full"
              getInputedValue={setUserGroup}
              value={userGroup}
              label="New User Group"
              required
              isEmpty={userGroupIsEmpty}
              id="usergroup"
              errMsg={errorMsg}
            />
          </div>
        </div>

        <div className="w-full h-24 px-12 pt-4 pb-8 phone:pb-2 gap-2 phone:px-4 phone:gap-2  mt-4 flex justify-end phone:justify-start phone:flex-col-reverse phone:my-4 items-center">
          <div className=" phone:w-full phone:mr-0">
            <Button
              variant="primaryPrimaryTwo500"
              width="full"
              //   disabled={disableValue}
              onClick={() => {
                createGroup();
              }}
              id="SaveCourseButtonId"
            >
              Create New User Group
            </Button>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default UserGroupModal;
