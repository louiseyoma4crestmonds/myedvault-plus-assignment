import { useEffect, useState } from "react";
import Router from "next/router";
// import { useOnClickOutside } from "usehooks-ts";
import { deleteUserAccount, updateUserDetails } from "src/pages/api/user/admin";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import CheckBox from "@/sharedComponents/atoms/CheckBox";

import { getAllUserGroup } from "src/pages/api/user";
import DeleteModal from "../DeleteModal";
import Backdrop from "../Backdrop";
import PasswordReset from "../PasswordReset";
import ProcessSuccessfulModal from "../../atoms/ProcessSuccessfulModal";
import CrestAgileInput from "../../atoms/CrestAgileInput";
import Button from "../../atoms/Button";
import { UserDetailsProps } from "./UserDetails.type";
import styles from "./UserDetails.module.css";

function UserDetails(props: UserDetailsProps): JSX.Element {
  const { selectedUser, userDetail } = props;

  const [displayPasswordReset, setDisplayPasswordReset] = useState(false);

  const [firstName, setFirstName] = useState(selectedUser.first_name);
  const [lastName, setLastName] = useState(selectedUser.last_name);

  const [activeState, setActiveState] = useState(selectedUser.is_active);
  const [notActiveState, setNotActiveState] = useState(!selectedUser.is_active);

  const [showSuccessfulModal, setShowSuccessfulModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [firstNameIsEmpty] = useState(false);
  const [lastNameIsEmpty] = useState(false);

  const [changesUpdate] = useState(true);
  const [action, setAction] = useState<"Saved" | "Deleted">("Saved");
  // const [isOpen, setIsOpen] = useState(false);
  const [groupSelected, setGroupSelected] = useState(selectedUser.group);
  const [userGroupAvailable, setUserGroupAvailable] = useState<string[]>([]);
  const [pageReady, setPageReady] = useState(false);

  const [userIsAdmin, setUserIsAdmin] = useState(selectedUser.is_tenant_admin);
  // const dropdownRef = useRef<HTMLDivElement>(null);

  // useOnClickOutside(dropdownRef, () => setIsOpen(false));

  const displayChangePassword = () => {
    setDisplayPasswordReset(true);
  };

  useEffect(() => {
    getAllUserGroup(userDetail.userToken).then((res) => {
      const userArray: string[] = [];
      if (res.data.groups.length > 0) {
        res.data.groups.forEach((userGroup: any) => {
          userArray.push(userGroup.title);
        });
      }

      setUserGroupAvailable(userArray);
      setPageReady(true);
    });
  }, []);

  useEffect(() => {
    if (userIsAdmin[1] === false) {
      setUserIsAdmin(false);
    }
    if (userIsAdmin[1] === true) {
      setUserIsAdmin(true);
    }
  }, [userIsAdmin]);

  const deleteCallBack = () => {
    deleteUserAccount(selectedUser.id, userDetail.userToken).then(() => {
      setAction("Deleted");
      setShowDeleteModal(false);
      setShowSuccessfulModal(true);
      setTimeout(() => {
        setShowSuccessfulModal(false);
        //  console.log(setFirstNameIsEmpty, setLastNameIsEmpty);
        Router.push(
          {
            pathname: "/admin-portal/user-management/all-user",
          },
          "/admin-portal/user-management/all-user"
        );
      }, 1000);
    });
  };

  const deleteUserDetails = () => {
    setAction("Deleted");
    setShowDeleteModal(true);
  };

  const [isLoading] = useState(false);

  const saveChanges = () => {
    updateUserDetails(userDetail.userToken, {
      userId: selectedUser.id,
      firstName,
      lastName,
      isActive: activeState,
      isTenantAdmin: userIsAdmin,
      groupSelected,
    }).then((response: any) => {
      if (response?.data?.code === 201) {
        setTimeout(() => {
          setAction("Saved");
          setShowSuccessfulModal(true);
        }, 1600);
        setTimeout(() => {
          Router.reload();
        }, 1700);

        setTimeout(() => {
          setShowSuccessfulModal(false);
        }, 2000);
      }
    });
  };

  // console.log("The selected user: ", selectedUser);

  if (pageReady) {
    return (
      <div className={styles.frame2}>
        {isLoading && (
          <Backdrop>
            <LoadingState />
          </Backdrop>
        )}

        {displayPasswordReset && (
          <Backdrop>
            <PasswordReset
              closePasswordReset={setDisplayPasswordReset}
              userEmail={selectedUser.email}
            />
          </Backdrop>
        )}

        {showSuccessfulModal && (
          <ProcessSuccessfulModal
            closeModal={() => {}}
            action={action}
            changesUpdate={changesUpdate}
          />
        )}
        {showDeleteModal && (
          <DeleteModal
            setShowDeleteModal={setShowDeleteModal}
            deleteCallBack={deleteCallBack}
            userEmail={selectedUser.email}
            singleUser
          />
        )}
        <div className={styles.pageTitle}>All Users</div>
        <div className={styles.innerFrame}>
          <div className={styles.emailFrame}>{selectedUser.email}</div>

          <div className={styles.content}>
            <div className="w-full mt-10 px-4 flex rounded-lg ">
              <div className="w-full flex flex-row phone:flex-col gap-y-0 gap-x-4 phone:gap-x-0 phone:gap-y-4 py-6">
                <div className="w-5/12 phone:w-full">
                  <CrestAgileInput
                    id="firstName"
                    variant="text"
                    height="medium"
                    width="full"
                    getInputedValue={setFirstName}
                    value={firstName}
                    label="First Name"
                    required
                    isEmpty={firstNameIsEmpty}
                  />
                </div>
                <div className="w-5/12 phone:w-full">
                  <CrestAgileInput
                    id="lastName"
                    variant="text"
                    height="medium"
                    width="full"
                    getInputedValue={setLastName}
                    value={lastName}
                    label="Last Name"
                    required
                    isEmpty={lastNameIsEmpty}
                  />
                </div>
              </div>
            </div>

            <div className="w-full flex justify-center">
              <div className={styles.horizontalRule} />
            </div>

            <div className="p-6  flex gap-x-2">
              <div id="" className="self-center">
                <CheckBox
                  id="makeUserAdminCheckBox"
                  getCheckedElement={setUserIsAdmin}
                  state="default"
                  checked={userIsAdmin}
                />
              </div>
              <div className="text-sm self-center text-[#555555]">
                Make this user an admin
              </div>
            </div>

            <div className="w-full flex justify-center">
              <div className={styles.horizontalRule} />
            </div>

            <div className="w-full p-4 space-y-6">
              <div className="w-full text-[#262626]  p-2 font-bold ">
                User Status
              </div>
              <div className="w-full flex flex-row phone:flex-col gap-y-4">
                <div className="w-full">
                  <div className="w-full h-6 flex ">
                    <span>
                      <input
                        id="makeUserActiveRadio"
                        type="radio"
                        name="status"
                        checked={activeState}
                        className={`w-6 h-6 phone:w-6 phone:h-6 accent-[#663AC9] border-[#663AC9]`}
                        onClick={() => {
                          setNotActiveState(false);
                          setActiveState(true);
                        }}
                      />
                    </span>
                    <div className="ml-2 text-neutral-800 text-base font-medium">
                      Active
                    </div>
                  </div>
                  <div className="py-2 text-neutral-800 text-sm font-normal font-['GT Walsheim Pro'] leading-normal">
                    Designates whether this user should be treated as active.
                  </div>
                </div>
                <div className="w-full">
                  <div className="w-full h-6 flex ">
                    <span>
                      <input
                        id="makeUserInActiveRadio"
                        type="radio"
                        name="status"
                        checked={notActiveState}
                        className={`w-6 h-6 phone:w-6 phone:h-6 accent-[#663AC9] border-[#663AC9]`}
                        onClick={() => {
                          setActiveState(false);
                          setNotActiveState(true);
                        }}
                      />
                    </span>
                    <div className="ml-2 text-neutral-800 text-base font-medium">
                      Inactive
                    </div>
                  </div>
                  <div className="py-2 text-neutral-800 text-sm font-normal font-['GT Walsheim Pro'] leading-normal">
                    Designates whether this user should be treated as Inactive
                    instead of deleting.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full p-8 mt-4 bg-white rounded-[8px] ">
            <div className="w-full flex flex-col mt-10 gap-y-[24px]">
              <div className="w-full h-[44px]  bg-[#F5F5F5] px-[16px] py-[10px] font-bold text-[16px] text-[#262626]">
                User Group
              </div>

              <div className="w-[70%] flex flex-col gap-y-[24px] px-[8px]">
                <div className="w-full text-[#262626] text-[16px]">
                  Each group sees only the courses and resources relevant to
                  them.
                </div>
              </div>
              <div className="w-full h-[45px] flex items-center gap-x-4 relative">
                <CrestAgileInput
                  id="selectUserGroup"
                  variant="select"
                  height="medium"
                  width="full"
                  selectOptions={userGroupAvailable}
                  getInputedValue={setGroupSelected}
                  value={groupSelected}
                  label=""
                  required={false}
                />

                {/*                
                <div
                  className="w-[260px] z-5 flex justify-between  items-center h-full border-[1px] border-[#DEDEDE] rounded-[4px] p-[12px] cursor-pointer"
                  onClick={() => {
                    setIsOpen(!isOpen);
                  }}
                  tabIndex={0}
                  role="button"
                  onKeyDown={() => {}}
                >
                  <span>{groupSelected}</span>
                  <img
                    src="/icons/courseLibraryIcons/moduleAndTaskIcons/QuizScreen/arrow-down.svg"
                    alt=""
                    className={`${isOpen ? "rotate-180" : "rotate-0"} w-4 h-4 `}
                  />
                </div>
                {isOpen && (
                  <div className={styles.menuFrame} ref={dropdownRef}>
                    {userGroupAvailable.length > 0
                      ? userGroupAvailable.map((items: any) => (
                          <div
                            className={styles.menuFrameInner}
                            role="button"
                            tabIndex={0}
                            onKeyDown={() => {}}
                            onClick={() => {
                              setGroupSelected(items.title);
                              setIsOpen(false);
                            }}
                            //  id={`editCourseFromCard${index}`}
                          >
                            <span className="cursor-pointer ml-2">
                              {items.title}
                            </span>
                          </div>
                        ))
                      : null}
                  </div>
                )} */}
              </div>
            </div>
          </div>

          <div className="w-full mt-4 p-8 bg-white rounded-[8px]">
            <div className="w-full px-4">
              <div className="w-full py-4">
                <div className="w-full text-neutral-800 text-base font-bold font-['GT Walsheim Pro'] leading-normal">
                  Reset User Password
                </div>
                <div className="w-full text-[#555555] text-sm font-normal font-['GT Walsheim Pro'] leading-normal">
                  You can easily reset their password here. A new, temporary
                  password will be generated and sent to the user email,
                  prompting them to create a secure, personal password upon
                  their next login.
                </div>
                <div className="w-full phone:w-full ">
                  <div className="w-[23%]  phone:full mt-4 phone:w-3/4 ">
                    <Button
                      id="passwordResetButton"
                      variant="secondaryPrimaryTwo500"
                      width="normal"
                      onClick={displayChangePassword}
                    >
                      <span className="py-1.5">Reset Password</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.base}>
            <Button variant="secondaryRed500" onClick={deleteUserDetails}>
              <p className="py-1.5 phone:py-1.5 phone:w-full">Delete</p>
            </Button>

            <span className="flex phone:flex-col phone:flex-col-reverse phone:gap-4">
              <div
                id="discardChangesButton"
                className="phone:w-full px-6 phone:px-4 mr-4 py-3.5 phone:py-3 rounded border border-indigo-500 justify-center items-center gap-2.5 inline-flex"
                onClick={() => {
                  Router.reload();
                }}
                role="button"
                tabIndex={0}
                onKeyDown={() => {
                  Router.reload();
                }}
              >
                <p className="text-center text-indigo-500 text-base font-normal font-['Nunito Sans'] leading-tight">
                  Discard Changes
                </p>
              </div>
              <Button
                id="saveChangesButton"
                variant="primaryBlue500"
                onClick={saveChanges}
              >
                <p className="w-full">Save Changes</p>
              </Button>
            </span>
          </div>
        </div>
      </div>
    );
  }
  return <LoadingState />;
}

export default UserDetails;
