import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import Router from "next/router";
import { useOnClickOutside } from "usehooks-ts";
import Button from "@/admin/atoms/Button";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import ButtonText from "@/sharedComponents/atoms/ButtonText";

import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import Backdrop from "src/Candidate/molecules/Backdrop";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import { createNewUser, getAllUserGroup } from "src/pages/api/user";
import CreateUserGroupModal from "../../CourseManagerComponents/CreateUserGroupModal";
import styles from "./CreateUserBackground.module.css";

type CreateUserBackgroundProps = {
  userDetail: any;
};

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

function CreateUserBackground(props: CreateUserBackgroundProps): JSX.Element {
  const { userDetail } = props;

  const [noUserAdded] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [emailExists, setEmailExists] = useState(false);
  //  const initialLastName = selectedUser.lastName;
  const [firstNameIsEmpty, setFirstNameIsEmpty] = useState(false);
  const [lastNameIsEmpty, setLastNameIsEmpty] = useState(false);
  const [emailIsEmpty, setEmailIsEmpty] = useState(false);
  const [showSuccessfulModal, setShowSuccessfulModal] = useState(false);
  // const [saveAndAddAnother, setSaveAndAddAnother] = useState(false);
  //  console.log(setFirstNameIsEmpty, setLastNameIsEmpty, setEmailIsEmpty);
  const [loading, setLoading] = useState(false);
  const [showSaveButton, setShowSaveButton] = useState<boolean>(false);
  const [showTrialAccountUpgradeModal, setShowTrialAccountUpgradeModal] =
    useState<boolean>(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [groupSelected, setGroupSelected] = useState("");
  const [userGroupAvailable, setUserGroupAvailable] = useState([]);
  const [userGroupAvailable2, setUserGroupAvailable2] = useState([]);

  const [displayGroupModal, setDisplayGroupModal] = useState(false);

  useOnClickOutside(dropdownRef, () => setIsOpen(false));

  useEffect(() => {
    if (noUserAdded) {
      Router.push({
        pathname: "/admin-portal/user-management/no-user-created",
      });
    }
  }, []);

  useEffect(() => {
    if (
      firstName !== "" &&
      lastName !== "" &&
      email !== "" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      setShowSaveButton(true);
    } else {
      setShowSaveButton(false);
    }
  });

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  const updateUserGroup = () => {
    getAllUserGroup(userDetail.userToken).then((res) => {
      //    console.log("FFFFFFF",res)
      setUserGroupAvailable2(res.data.groups);
      const nn: any = [];
      if (res.data.groups.length > 0) {
        res.data.groups.forEach((groups: any) => {
          nn.push(groups.title);
        });
      }
      setDisplayGroupModal(false);
      setUserGroupAvailable(Object.values(nn));
    });
  };

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);
    updateUserGroup();

    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  const closeModal = () => {
    setShowSuccessfulModal(false);
    // if (saveAndAddAnother) {
    //   setFirstName("");
    //   setLastName("");
    //   setEmail("");

    //   setFirstNameIsEmpty(false);
    //   setLastNameIsEmpty(false);
    //   setEmailIsEmpty(false);

    //   setShowSuccessfulModal(false);
    // } else {
    //    push to next p[age]
    //   setViewUserPage(true);
    // }
  };

  // const saveUserDetails =()=>{
  //     setViewUserPage(true);
  // }
  const resetValues = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setFirstNameIsEmpty(false);
    setLastNameIsEmpty(false);
    setEmailIsEmpty(false);
  };

  const registerNewUser = (saveAndAddAnother: boolean) => {
    setFirstNameIsEmpty(firstName.trim() === "");
    setLastNameIsEmpty(lastName.trim() === "");
    setEmailIsEmpty(email.trim() === "");
    if (
      !(
        firstName.trim() === "" ||
        lastName.trim() === "" ||
        email.trim() === ""
      )
    ) {
      setLoading(true);
      createNewUser(
        firstName,
        lastName,
        email,
        true,
        userDetail.userToken,
        groupSelected
      )
        .then((result) => {
          console.log("testing create response", result.data);
          if (result.data.code === 208) {
            setEmailExists(true);
          }
          if (result.data.message === "Trial Limit Excedded") {
            setShowTrialAccountUpgradeModal(true);
          }
          setLoading(false);
          if (result.data.status === "success") {
            setShowSuccessfulModal(true);

            setTimeout(() => {
              setShowSuccessfulModal(false);

              if (saveAndAddAnother) {
                resetValues();
              } else {
                Router.push(
                  {
                    pathname: "/admin-portal/user-management/all-user",
                  },
                  "/admin-portal/user-management/all-user"
                );
              }
            }, 1000);
          }
        })
        .catch(() => {
          setLoading(false);
          //   console.log(err);
        });
    }
  };

  return (
    <div className={styles.frame}>
      {displayGroupModal && (
        <CreateUserGroupModal
          ReactQuill={ReactQuill}
          isMobile={isMobile}
          token={userDetail.userToken}
          availableGroup={userGroupAvailable2}
          mode={"New"}
          target="modal"
          setDisplayModal={setDisplayGroupModal}
          callBack={updateUserGroup}
        />
      )}

      {loading && (
        <Backdrop>
          <LoadingSpinner />
        </Backdrop>
      )}
      {showSuccessfulModal && (
        <ProcessSuccessfulModal closeModal={closeModal} action={"Saved"} />
      )}
      <div className={styles.titleArea}>{!noUserAdded && "Create User"}</div>

      <div className="w-full pb-20">
        <div className={styles.middlePane}>
          <div className="w-full mt-10 px-4 flex rounded-lg bg-neutral-50">
            <div className="w-full flex flex-row phone:flex-col gap-y-0 gap-x-4 phone:gap-x-0 phone:gap-y-4 py-6">
              <div className="w-full">
                <CrestAgileInput
                  variant="text"
                  height="medium"
                  width="full"
                  getInputedValue={setFirstName}
                  value={firstName}
                  label="First Name"
                  required
                  isEmpty={firstNameIsEmpty}
                  id="firstName"
                />
              </div>
              <div className="w-full">
                <CrestAgileInput
                  variant="text"
                  height="medium"
                  width="full"
                  getInputedValue={setLastName}
                  value={lastName}
                  label="Last Name"
                  required
                  isEmpty={lastNameIsEmpty}
                  id="lastName"
                />
              </div>
            </div>
          </div>

          <div className="w-full mt-10 px-4 flex rounded-lg bg-neutral-50">
            <div className="w-full flex flex-row phone:flex-col gap-y-0 gap-x-4 phone:gap-x-0 phone:gap-y-4 py-6">
              <div className="w-8/12 phone:w-full">
                <CrestAgileInput
                  variant="email"
                  height="medium"
                  width="full"
                  getInputedValue={setEmail}
                  value={email}
                  label="Email"
                  required
                  isEmpty={emailIsEmpty}
                  id="email"
                />
                <div className={emailExists ? "text-green800 py-2" : "hidden"}>
                  Email already exists
                </div>
              </div>
            </div>
          </div>

          <div className="w-full flex flex-col mt-10 gap-y-[24px]">
            <div className="w-full h-[44px]  bg-[#F5F5F5] px-[16px] py-[10px] font-bold text-[16px] text-[#262626]">
              User Group
            </div>

            <div className="w-[70%] flex flex-col gap-y-[24px] px-[8px]">
              <div className="w-full text-[#262626] text-[16px]">
                Each group sees only the courses and resources relevant to them.
              </div>
            </div>
            <div className="w-full h-[45px] phone:h-auto flex phone:flex-col phone:space-y-2 items-center gap-x-4 relative">
              <div
                className="w-[260px] phone:w-full z-5 flex justify-between  items-center h-full border-[1px] border-[#DEDEDE] rounded-[4px] p-[12px] cursor-pointer"
                onClick={() => {
                  // setInnerClicked(true)
                  setIsOpen(!isOpen);
                }}
                tabIndex={0}
                role="button"
                onKeyDown={() => {}}
              >
                <span>{groupSelected}</span>
                <img
                  src="/icons/courseLibraryIcons/moduleAndTaskIcons/QuizScreen/arrow-down.svg"
                  alt="module and task"
                  className={`${isOpen ? "rotate-180" : "rotate-0"} w-4 h-4 `}
                />
              </div>
              {isOpen && (
                <div className={styles.menuFrame} ref={dropdownRef}>
                  {userGroupAvailable.length > 0
                    ? userGroupAvailable.map((items) => (
                        <div
                          className={styles.menuFrameInner}
                          role="button"
                          tabIndex={0}
                          onKeyDown={() => {}}
                          onClick={() => {
                            //   setInnerClicked(true)
                            setGroupSelected(items);
                            setIsOpen(false);
                          }}
                          //  id={`editCourseFromCard${index}`}
                        >
                          <span className="cursor-pointer ml-2">{items}</span>
                        </div>
                      ))
                    : null}
                </div>
              )}

              <div className="phone:w-full phone:flex ">
                <Button
                  variant="secondaryBlue500"
                  width={"normal"}
                  onClick={() => {
                    setDisplayGroupModal(true);
                  }}
                >
                  <span className="flex gap-x-2 items-center justify-center">
                    <Image
                      src="/icons/courseLibraryIcons/moduleAndTaskIcons/QuizScreen/plus.svg"
                      width={16}
                      height={16}
                      alt="quiz screen"
                    />
                    <span>Create New Group</span>
                  </span>
                </Button>
              </div>
            </div>
          </div>

          <div className="w-full mt-12 mb-16 h-20 flex-col justify-center items-start gap-2 inline-flex">
            <div className="w-[220px] justify-start items-center gap-2.5 inline-flex">
              <div className="w-6 h-6 justify-center items-center flex">
                <img
                  src="/icons/info-circle.svg "
                  className="w-6 h-6"
                  alt="infor"
                />
              </div>
              <div className="text-neutral-800 text-base font-medium  leading-normal">
                Default password
              </div>
            </div>
            <div className="w-full  text-[#555555] text-sm font-normal leading-normal">
              User get temporary password sent to the user email, prompting them
              to create a secure, personal password upon their login.
            </div>
          </div>
        </div>

        <div className="space-y-0 phone:space-y-4 flex flex-row phone:flex-col justify-between">
          <div className=" ">
            <Button
              id="cancelButton"
              variant="secondaryRed500"
              width={"full"}
              onClick={() => {
                Router.back();
              }}
            >
              <ButtonText>Cancel</ButtonText>
            </Button>
          </div>

          <div
            className={showSaveButton ? "" : " opacity-50 pointer-events-none"}
          >
            <div className="space-y-0 phone:space-y-4  flex flex-row phone:flex-col gap-x-2 phone:gap-x-0">
              <div className="">
                <Button
                  id="saveAndAddAnother"
                  variant="secondaryPrimaryTwo500"
                  width="full"
                  onClick={() => {
                    registerNewUser(true);
                  }}
                >
                  <ButtonText>Save and Add Another</ButtonText>
                </Button>
              </div>

              <div className="phone:w-full ">
                <Button
                  id="save"
                  variant="primaryPrimaryTwo500"
                  width="full"
                  onClick={() => {
                    registerNewUser(false);
                  }}
                >
                  <ButtonText>Save</ButtonText>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        {showTrialAccountUpgradeModal ? (
          <TrialAccountUpgradeModal
            isMobile={isMobile}
            closeButton={() => {
              setShowTrialAccountUpgradeModal(false);
            }}
          />
        ) : null}
      </div>
    </div>
  );
}

export default CreateUserBackground;
