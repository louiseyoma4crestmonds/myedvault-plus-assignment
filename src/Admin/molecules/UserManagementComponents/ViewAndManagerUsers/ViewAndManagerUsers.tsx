import { useEffect, useState } from "react";
import Router from "next/router";
import Moment from "react-moment";
import {
  deleteUserAccount,
  searchUser,
  sortUsers,
} from "src/pages/api/user/admin";
import Modal from "src/Candidate/molecules/Modal";
import Backdrop from "src/Candidate/molecules/Backdrop";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import Button from "@/admin/atoms/Button";
import Pagination from "@/sharedComponents/molecules/Pagination";
import CheckBox from "@/sharedComponents/atoms/CheckBox";
import Edit from "@/sharedComponents/atoms/Edit";
import Delete from "@/sharedComponents/atoms/delete";
import ButtonText from "@/sharedComponents/atoms/ButtonText";
import MainSearchBox from "@/sharedComponents/molecules/MainSearchBox";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import SelectBox from "src/Candidate/molecules/SelectBox";
import { ViewAndManageUserProps } from "./ViewAndManagerUsers.type";
import styles from "./ViewAndManagerUsers.module.css";

function ViewAndManagerUsers(props: ViewAndManageUserProps): JSX.Element {
  const [selectAllUsers, setSelectAllUsers] = useState<any>("");
  const [checkBoxValue, setCheckBoxValue] = useState<boolean>(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState<boolean>(false);
  const [showConfirmBulkDelete, setShowConfirmBulkDelete] =
    useState<boolean>(false);
  const [lengthOfUserIdsToDelete, setLengthOfUserIdsToDelete] =
    useState<number>(0);
  const [userToDelete, setUserToDelete] = useState<any>("");
  const [userIdsToDelete, setUserIdsTodelete] = useState<number[]>([]);
  // const [searchValue, setSearchValue] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const { availableUsers, isMobile, userDetail } = props;

  const [currentPage, setCurrentPage] = useState(1);
  const [displaySort, setDisplaySort] = useState(false);

  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [displayedUsers, setDisplayedUsers] = useState(availableUsers);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  console.log(setUserIdsTodelete, displaySort);

  console.log("displayed users", displayedUsers);

  // Search Iplementation
  useEffect(() => {
    if (searchTerm !== "" && searchTerm !== undefined && userDetail.userToken) {
      if (searchTerm.length > 2) {
        searchUser(userDetail.userToken, searchTerm).then((response) => {
          setDisplayedUsers(response.data.data[0]);
        });
      } else {
        setDisplayedUsers(availableUsers);
      }
    }
  }, [searchTerm]);

  // Sorting Implementation
  const [sortValue, setSortValue] = useState<string>("");
  /* Sort videos */
  useEffect(() => {
    if (sortValue !== "" && sortValue !== undefined) {
      sortUsers(userDetail.userToken, sortValue).then((response: any) => {
        if (response !== undefined) {
          if (response.data.status === 200) {
            setDisplayedUsers(response.data.data);
          }
        }
      });
    }
  }, [sortValue]);

  const loadUserOption = () => {};

  // const [usersToDelete, setUsersToDelete] = useState<UserSelectedType[]>([]);

  const viewUserDetails = (userEmail: string) => {
    localStorage.setItem("admin-selected", `${userEmail}`);
    Router.push(
      {
        pathname: "/admin-portal/user-management/view-user",
        query: {},
      },
      "/admin-portal/user-management/view-user"
    );
  };

  const displayAddedNewUserPage = () => {
    Router.push(
      {
        pathname: "/admin-portal/user-management/create-user",
      },
      "/admin-portal/user-management/create-user"
    );
  };

  useEffect(() => {
    if (selectAllUsers[0] === "checkAllUsersDesktop" && selectAllUsers[1]) {
      setCheckBoxValue(true);
    } else {
      setCheckBoxValue(false);
    }
  }, [selectAllUsers]);

  return (
    <div className={styles.frame}>
      {loading && (
        <Backdrop>
          <LoadingSpinner />
        </Backdrop>
      )}

      <div className="invisible w-0 h-0 phone:visible text-black text-lg font-bold phone:w-full phone:h-auto">
        Users
      </div>
      <div className={styles.topPane}>
        <div className="w-[325px] phone:w-full">
          <MainSearchBox
            placeholder="Search User"
            retrieveSearchTerm={setSearchTerm}
          />
        </div>

        <div className="w-[164px] phone:w-full">
          <Button
            variant="primaryBlue500"
            onClick={displayAddedNewUserPage}
            width="full"
            id="createNewUserButton"
          >
            <div className="w-full flex gap-x-1.5 place-content-center">
              <div>+</div>
              <div>
                <ButtonText>New User</ButtonText>
              </div>
            </div>
          </Button>
        </div>
      </div>
      <div className={styles.contentPane}>
        <div className={styles.contentHeader}>
          <div className="w-10/12 phone:w-1/2 phone:w-full  flex items-center text-sm font-semibold outline-none" />
          {
            <div
              onClick={() => {
                setDisplaySort(true);
              }}
              tabIndex={0}
              role="button"
              onKeyDown={() => {}}
              className="flex px-1 gap-x-1 w-2/12 phone:w-3/4 mt-2 mb-2 bg-neutral-50 rounded-sm border border-neutral-200"
            >
              <div className="self-center">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5.88833 8.64618L5.19078 9.29266V5.49978C5.19078 5.36717 5.13394 5.24 5.03277 5.14624C4.93159 5.05247 4.79438 4.99979 4.6513 4.99979C4.50822 4.99979 4.371 5.05247 4.26983 5.14624C4.16865 5.24 4.11182 5.36717 4.11182 5.49978V9.29266L3.41427 8.64618C3.31252 8.5551 3.17624 8.50471 3.03479 8.50585C2.89334 8.50699 2.75803 8.55957 2.65801 8.65227C2.55799 8.74497 2.50125 8.87037 2.50002 9.00147C2.49879 9.13256 2.55317 9.25886 2.65144 9.35316L4.26988 10.8531C4.32 10.8997 4.37953 10.9366 4.44507 10.9618C4.51061 10.987 4.58088 11 4.65184 11C4.7228 11 4.79306 10.987 4.8586 10.9618C4.92414 10.9366 4.98368 10.8997 5.03379 10.8531L6.65223 9.35316C6.7505 9.25886 6.80488 9.13256 6.80365 9.00147C6.80242 8.87037 6.74569 8.74497 6.64566 8.65227C6.54564 8.55957 6.41033 8.50699 6.26888 8.50585C6.12743 8.50471 5.99115 8.5551 5.88941 8.64618H5.88833Z"
                    fill="#7B7B7B"
                  />
                  <path
                    d="M9.34856 2.64637L7.73012 1.14641C7.67987 1.09976 7.62008 1.06287 7.55425 1.03792C7.42227 0.987361 7.27406 0.987361 7.14208 1.03792C7.07625 1.06287 7.01645 1.09976 6.96621 1.14641L5.34777 2.64637C5.2495 2.74067 5.19512 2.86696 5.19635 2.99806C5.19758 3.12915 5.25431 3.25455 5.35434 3.34725C5.45436 3.43996 5.58967 3.49254 5.73112 3.49368C5.87257 3.49482 6.00885 3.44442 6.11059 3.35335L6.80922 2.70687V6.49975C6.80922 6.63235 6.86606 6.75952 6.96723 6.85329C7.06841 6.94705 7.20562 6.99973 7.3487 6.99973C7.49178 6.99973 7.629 6.94705 7.73017 6.85329C7.83135 6.75952 7.88819 6.63235 7.88819 6.49975V2.70687L8.58573 3.35335C8.68748 3.44442 8.82376 3.49482 8.96521 3.49368C9.10666 3.49254 9.24196 3.43996 9.34199 3.34725C9.44201 3.25455 9.49875 3.12915 9.49998 2.99806C9.50121 2.86696 9.44683 2.74067 9.34856 2.64637Z"
                    fill="#7B7B7B"
                  />
                </svg>
              </div>

              <div className="self-center font-bold   text-neutral-800 text-xs font-normal ">
                <div>
                  <div className="flex gap-x-1">
                    <div className="self-center font-bold">Sort</div>

                    <div className="flex">
                      {":"}
                      <SelectBox
                        height={5}
                        offBorder
                        selectOptions={["firstname", "lastname"]}
                        getInputedValue={setSortValue}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>

        <div className="w-full h-1 border-t" />
        <div className="w-full h-auto px-6 space-y-4 pt-4 phone:px-0 ">
          <div className="w-full flex flex-row-reverse px-2">
            <div
              className={
                checkBoxValue || lengthOfUserIdsToDelete > 0
                  ? "self-center w-[112px]"
                  : "pointer-events-none opacity-10 w-[112px]"
              }
            >
              <Button
                variant="primaryRed500"
                width="full"
                onClick={() => {
                  setShowConfirmBulkDelete(true);
                }}
              >
                <ButtonText>Delete</ButtonText>
              </Button>
            </div>
          </div>

          <div className="h-full phone:px-2 ">
            {loading === false && displayedUsers.length > 0 ? (
              <div>
                <div>
                  <div className="py-2  px-3 bg-[#f9fafb]  border-b rounded-t flex justify-between font-bold text-xs text-black900 ">
                    <div className="w-full flex self-center gap-x-2 ">
                      <div className="w-0.5/12">
                        <CheckBox
                          id={"checkAllUsersDesktop"}
                          checked={false}
                          getCheckedElement={setSelectAllUsers}
                          state="default"
                        />
                      </div>

                      <div className="w-1" />

                      <div
                        id="table-name"
                        className="w-2/12 phone:w-4/12 self-center"
                      >
                        NAME
                      </div>
                      <div
                        id="table-group"
                        className="w-2/12 phone:hidden self-center"
                      >
                        GROUP
                      </div>
                      <div
                        id="table-status"
                        className="w-2/12 self-center phone:hidden"
                      >
                        STATUS
                      </div>
                      <div
                        id="table-date-added"
                        className="w-2/12 self-center phone:hidden "
                      >
                        DATE ADDED
                      </div>
                      <div
                        id="table-last-login"
                        className="w-2/12 self-center phone:hidden"
                      >
                        LAST LOGIN
                      </div>
                      <div className="phone:w-5/12 tablet:hidden desktop:hidden laptop:hidden plasma:hidden" />
                      <div
                        id="table-action"
                        className="w-1/12 phone:w-2/12 self-center "
                      >
                        ACTION
                      </div>
                    </div>
                  </div>
                  {displayedUsers
                    .slice(
                      (currentPage - 1) * itemsPerPage,
                      currentPage * itemsPerPage
                    )
                    .map((eachUser: any) => (
                      <div className="flex justify-between border py-2 px-3 text-sm">
                        <div className="w-full gap-x-2 flex self-center ">
                          <div className="w-0.5/12 self-center">
                            <CheckBox
                              id={eachUser?.id?.toString()}
                              state="default"
                              checked={checkBoxValue}
                              getCheckedElement={() => {
                                let found = false;
                                let elementPosition = 0;
                                for (
                                  let i = 0;
                                  i < userIdsToDelete.length;
                                  i += 1
                                ) {
                                  if (userIdsToDelete[i] === eachUser.id) {
                                    found = true;
                                    elementPosition = i;
                                  }
                                }
                                if (found) {
                                  userIdsToDelete.splice(elementPosition, 1);
                                  setLengthOfUserIdsToDelete(
                                    lengthOfUserIdsToDelete - 1
                                  );
                                }
                                if (!found) {
                                  userIdsToDelete.push(eachUser.id);
                                  setLengthOfUserIdsToDelete(
                                    lengthOfUserIdsToDelete + 1
                                  );
                                }
                              }}
                            />
                          </div>

                          <div className="w-1" />

                          <div
                            className="w-2/12 phone:w-5/12 self-center hover:text-blue500 hover:underline"
                            tabIndex={0}
                            role="button"
                            onKeyDown={() => {}}
                            onClick={() => {
                              viewUserDetails(eachUser.email);
                            }}
                          >
                            <span className="">
                              {`${(
                                eachUser.first_name +
                                " " +
                                eachUser.last_name
                              ).slice(0, 28)}`}
                              {(eachUser.first_name + eachUser.last_name)
                                .length > 24
                                ? "..."
                                : ""}
                            </span>
                          </div>
                          <div className="w-2/12 self-center phone:hidden ">
                            {eachUser.group}
                          </div>
                          <div className="w-2/12 self-center phone:hidden">
                            <div
                              className={
                                eachUser.is_active
                                  ? "h-[22px] px-2 py-0.5 bg-[#eaf5e8] text-[#009b41] rounded-[99px] justify-center items-center gap-2 inline-flex"
                                  : "h-[22px] px-2 py-0.5 bg-white200 text-black600 rounded-[99px]  justify-center items-center gap-2 inline-flex"
                              }
                            >
                              <div
                                className={
                                  eachUser.is_active
                                    ? "w-2 h-2 bg-[#69c380] rounded-full"
                                    : "w-2 h-2 bg-white500 rounded-full"
                                }
                              />
                              <div className="text-center  text-xs font-normal font-['GT Walsheim Pro'] leading-[18px]">
                                {eachUser.is_active ? "Active" : "Inactive"}
                              </div>
                            </div>
                          </div>
                          <div className="w-2/12 self-center phone:hidden ">
                            <Moment format="D/M/yy">
                              {eachUser.date_added}
                            </Moment>
                          </div>
                          <div className="w-2/12 self-center phone:hidden">
                            <Moment format="D/M/yy">
                              {eachUser.last_login_date}
                            </Moment>
                          </div>
                          <div className="phone:w-5/12 tablet:hidden desktop:hidden laptop:hidden plasma:hidden" />
                          <div className="w-1/12 phone:w-2/12 flex gap-x-2 self-center">
                            <div
                              id={`edit${eachUser.email.split("@")[0]}`}
                              tabIndex={0}
                              role="button"
                              onKeyDown={() => {}}
                              onClick={() => {
                                viewUserDetails(eachUser.email);
                              }}
                            >
                              <Edit />
                            </div>
                            <div
                              id={`delete${eachUser.email.split("@")[0]}`}
                              tabIndex={0}
                              role="button"
                              onKeyDown={() => {}}
                              onClick={() => {
                                if (eachUser.is_root_account === false) {
                                  setShowConfirmDelete(true);
                                  setUserToDelete(eachUser.id);
                                }
                              }}
                            >
                              {eachUser.is_root_account ? (
                                <div className="opacity-25 pointer-events-none">
                                  <Delete usage="Page" />
                                </div>
                              ) : (
                                <Delete usage="Page" />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
                <div className="flex place-content-center py-4">
                  <div className="text-center">
                    <span className="font-bold text-sm text-[#262626]  ">
                      {" "}
                      {displayedUsers.length === 1
                        ? `${displayedUsers.length} User`
                        : `${displayedUsers.length} Users`}
                    </span>
                    <Pagination
                      listOfItems={displayedUsers}
                      itemsPerPage={itemsPerPage}
                      currentPage={currentPage}
                      setCurrentPage={(page) => {
                        setCurrentPage(page);
                      }}
                      setItemsPerPage={(n) => {
                        setItemsPerPage(n);
                        setCurrentPage(1);
                      }}
                      isMobile={isMobile}
                      loadUserOption={loadUserOption}
                    />
                  </div>
                </div>
              </div>
            ) : null}
            {displayedUsers.length < 1 ? (
              <div className="w-full flex justify-center text-2xl h-screen">
                <div className="mt-24">No user found...</div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      {/* Modal Zone */}
      <div>
        {showDeleteModal ? (
          <ProcessSuccessfulModal
            closeModal={() => {
              setShowDeleteModal(false);
            }}
            action="Deleted"
          />
        ) : null}

        {/* Confirm single delete */}
        <Modal
          isOpen={showConfirmDelete}
          onClose={() => {
            setShowConfirmDelete(false);
          }}
        >
          <div className="w-full">
            <div className="space-y-12 px-4">
              <div className="w-full flex place-content-center ">
                <div className="mt-8">
                  <Delete usage="Modal" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-xl font-medium">
                  Are you sure you want to delete this user?
                </div>
                <div>
                  All information related to this user will also be deleted
                </div>
              </div>

              <div className="w-full flex gap-x-2 place-content-center">
                <div>
                  <Button
                    variant="secondaryBlack500"
                    onClick={() => {
                      setShowConfirmDelete(false);
                    }}
                  >
                    <ButtonText>No, Cancel</ButtonText>
                  </Button>
                </div>
                <div>
                  <Button
                    variant="primaryRed500"
                    onClick={() => {
                      setLoading(true);
                      setShowConfirmDelete(false);
                      if (userDetail.userToken) {
                        deleteUserAccount(
                          userToDelete,
                          userDetail.userToken
                        ).then((response: any) => {
                          console.log(response.data.status);
                          if (response?.data?.status === 204) {
                            setLoading(false);
                            setShowDeleteModal(true);

                            setTimeout(() => {
                              setShowDeleteModal(false);
                              Router.reload();
                            }, 1000);
                          }
                        });
                      }
                    }}
                  >
                    <ButtonText>Yes, Delete</ButtonText>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Modal>

        {/* Modal for confirming bulk delete */}
        <Modal
          isOpen={showConfirmBulkDelete}
          onClose={() => {
            setShowConfirmBulkDelete(false);
          }}
        >
          <div className="w-full">
            <div className="space-y-12 px-4">
              <div className="w-full flex place-content-center ">
                <div className="mt-8">
                  <Delete usage="Modal" />
                </div>
              </div>
              <div className="w-full text-center space-y-4">
                <div className="text-xl font-medium">
                  Are you sure you want to delete these users?
                </div>
                <div>
                  All the users you have selected and all information related to
                  each event will also be deleted
                </div>
              </div>

              <div className="w-full flex gap-x-2 place-content-center">
                <div>
                  <Button
                    variant="secondaryBlack500"
                    onClick={() => {
                      setShowConfirmBulkDelete(false);
                    }}
                  >
                    <ButtonText>No, Cancel</ButtonText>
                  </Button>
                </div>
                <div>
                  <Button
                    variant="primaryRed500"
                    onClick={() => {
                      setShowConfirmBulkDelete(false);
                      if (checkBoxValue) {
                        for (let i = 0; i < displayedUsers.length; i += 1) {
                          setLoading(true);
                          if (
                            userDetail.userToken !== undefined &&
                            userDetail.userToken !== ""
                          ) {
                            deleteUserAccount(
                              userDetail.userToken,
                              displayedUsers[i].id
                            );
                          }
                        }
                        setTimeout(() => {
                          setShowDeleteModal(true);
                        }, 1000);
                        setTimeout(() => {
                          Router.reload();
                        }, 2000);
                      }
                      if (!checkBoxValue && userIdsToDelete.length > 0) {
                        for (let i = 0; i < userIdsToDelete.length; i += 1) {
                          setLoading(true);
                          if (
                            userDetail.userToken !== undefined &&
                            userDetail.userToken !== ""
                          ) {
                            deleteUserAccount(
                              userIdsToDelete[i],
                              userDetail.userToken
                            ).then((response: any) => {
                              if (response?.data?.code === 200) {
                                // Pass
                              }
                            });
                          }
                        }

                        setTimeout(() => {
                          setShowDeleteModal(true);
                        }, 1000);
                        setTimeout(() => {
                          Router.reload();
                        }, 2000);
                      }
                    }}
                  >
                    <ButtonText>Yes, Delete</ButtonText>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}

export default ViewAndManagerUsers;
