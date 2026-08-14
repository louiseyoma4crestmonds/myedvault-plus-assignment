import { useEffect, useState } from "react";
import Router from "next/router";
import moment from "moment";
// import Script from "next/script";
// import AllCoursesBackground from "@/admin/molecules/CourseManagerComponents/AllCoursesBackground";
import {
  deleteUserGroup,
  getAllUserGroup,
  getSessionDetails,
} from "src/pages/api/user";
// import { tawkLink } from "src/services/connection";
import { UserDetailContext, UserInterface } from "@/admin/Contexts/context";
import Navigation from "@/admin/organisms/Navigation";
import Backdrop from "@/admin/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import Button from "@/admin/atoms/Button";
import Pagination from "@/sharedComponents/molecules/Pagination";
import WhiteTrash from "@/admin/atoms/Icons/WhiteTrash";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import CheckBox from "@/sharedComponents/atoms/CheckBox";
import SearchIcon from "@/sharedComponents/atoms/SearchIcon";
import SearchButtonWhite from "@/admin/atoms/Icons/SearchButtonWhite";
import DeleteGroupModal from "./DeleteGroupModal";
import styles from "./usergroup-list.module.css";

function UserGroupList(): JSX.Element {
  const [navMenuItem, setNavMenuItem] = useState<string[]>([
    "Home",
    "User Management",
    "All User",
  ]);

  const [checkedLength, setCheckedLength] = useState(0);
  const [pageReady, setPageReady] = useState(false);
  const [userDetailMain, setUserDetailsMain] = useState<UserInterface>({
    name: "",
    tenant_id: 0,
    tenent: "",
    userToken: "",
    isMobile: false,
    breadCrumbs: navMenuItem,
    setBreadCrumb: setNavMenuItem,
  });

  const subNavigationItems: any = ["all-user", "user-group"];
  const [userGroupAvailable, setUserGroupAvailable] = useState([]);
  const [currentuserGroup, setCurrentUserGroup] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [groupId, setGroupId] = useState(0);
  const [displayDeleteGroupModal, setDisplayDeleteGroupModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [displaySuccessful, setDisplaySuccessful] = useState(false);
  const [checkedState, setCheckedState] = useState<boolean[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [batchDelete, setBatchDelete] = useState(false);

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  const batchSelecte = (courseProperties: any) => {
    const checkedVal2 = checkedState.map(() => {
      if (courseProperties[1] === true) {
        return true;
      }

      return false;
    });
    setCheckedState(checkedVal2);

    // eslint-disable-next-line
    const trueCount = checkedVal2.reduce((count, currentItem) => {
      return count + (currentItem === true ? 1 : 0);
    }, 0);
    setCheckedLength(trueCount);
  };

  const setCheckedElement = (clickedState: any) => {
    const newArrayValue = checkedState.map((checkedItem, index) => {
      if (index === Number(clickedState[0])) {
        return clickedState[1];
      }
      return checkedItem;
    });
    setCheckedState(newArrayValue);
    // eslint-disable-next-line
    const trueCount = newArrayValue.reduce((count, currentItem) => {
      return count + (currentItem === true ? 1 : 0);
    }, 0);
    setCheckedLength(trueCount);
  };

  useEffect(() => {
    localStorage.setItem("current-tab", "User Manager");
    localStorage.setItem("sub-nav", "all-user");

    setIsMobile(window.innerWidth <= 768);
    getSessionDetails().then((response: any) => {
      if (response === null || response === undefined) {
        Router.replace(
          {
            pathname: "/sign-in",
          },
          "/sign-in"
        );
      } else {
        setUserDetailsMain({
          name: response.user.user.token.token.userData.data[0].user.first_name,
          tenant_id:
            response.user.user.token.token.userData.data[0].user.tenant_id,
          tenent: response.user.user.token.token.userData.data[0].user.tenant,
          userToken: response.user.user.token.token.userData.data[0].token,
          isMobile: isMobile,
          breadCrumbs: navMenuItem,
          setBreadCrumb: setNavMenuItem,
        });

        localStorage.removeItem("groupId");
        getAllUserGroup(
          response.user.user.token.token.userData.data[0].token
        ).then((res) => {
          console.log("FFFFFFF", res.data);
          const checkedVal2 = res.data.groups.map(() => false);
          setCheckedState(checkedVal2);
          setCheckedLength(0);

          if (res.data.groups.length > 0) {
            setUserGroupAvailable(res.data.groups);

            setCurrentUserGroup(res.data.groups);
            setPageReady(true);
          } else {
            Router.push(
              "/admin-portal/user-management/user-group/no-group-created"
            );
          }
        });

        window.addEventListener("resize", handleWindowSizeChange);
        return () => {
          window.removeEventListener("resize", handleWindowSizeChange);
        };
      }
    });
  }, []);

  const handleCloseProcess = () => {
    setDisplaySuccessful(false);
  };

  const deleteSelectedGroup = () => {
    setIsLoading(true);
    if (batchDelete) {
      checkedState.forEach((checkedGroup, index) => {
        if (checkedGroup === true) {
          /* eslint-disable */
          deleteUserGroup(
            userDetailMain.userToken,
            currentuserGroup[index]["id"]
          ).then(() => {
            if (index + 1 >= currentuserGroup.length) {
              setIsLoading(false);
              setDisplaySuccessful(true);
              getAllUserGroup(userDetailMain.userToken).then((res) => {
                if (res.data.groups.length > 0) {
                  setUserGroupAvailable(res.data.groups);
                  setCurrentUserGroup(res.data.groups);
                } else {
                  Router.push(
                    "/admin-portal/user-management/user-group/no-group-created"
                  );
                }
              });
              setTimeout(() => {
                setDisplaySuccessful(false);
                setDisplayDeleteGroupModal(false);
              }, 1300);
            }
          });
        }
      });
    } else {
      deleteUserGroup(userDetailMain.userToken, groupId).then(() => {
        setIsLoading(false);
        setDisplaySuccessful(true);
        getAllUserGroup(userDetailMain.userToken).then((res) => {
          if (res.data.groups.length > 0) {
            setUserGroupAvailable(res.data.groups);
            setCurrentUserGroup(res.data.groups);
          } else {
            Router.push(
              "/admin-portal/user-management/user-group/no-group-created"
            );
          }
        });
        setTimeout(() => {
          setDisplaySuccessful(false);
          setDisplayDeleteGroupModal(false);
        }, 1300);
      });
    }
  };

  const searchGroup = (value: string) => {
    if (value === "") {
      setCurrentUserGroup(userGroupAvailable);
    } else {
      /* eslint-disable */
      setCurrentUserGroup(
        userGroupAvailable.filter((group: any) => {
          return group.title.toLowerCase().startsWith(searchTerm.toLowerCase());
        })
      );
    }
  };

  const loadGroupOptionFromArrow = (
    limit: string,
    currentPageFromArrow: number
  ) => {
    setCurrentUserGroup(
      userGroupAvailable.slice(Number(limit), currentPageFromArrow)
    );
  };

  const loadGroupOption = (limit: string) => {
    if (limit === "all") {
      setCurrentUserGroup(
        userGroupAvailable.slice(0, userGroupAvailable.length)
      );
    } else {
      setCurrentUserGroup(
        userGroupAvailable.slice(
          (currentPage - 1) * Number(limit),
          Math.min(currentPage * Number(limit), userGroupAvailable.length)
        )
      );
    }
  };

  if (pageReady) {
    return (
      <Navigation
        activeNavigationPaneItem={"user-management"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="user-group"
        breadCrumbs={navMenuItem}
        title="User Group List - Admin"
      >
        <UserDetailContext.Provider value={userDetailMain}>
          {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
          <div className={styles.frame}>
            {displayDeleteGroupModal && (
              <DeleteGroupModal
                setShowDeleteModal={setDisplayDeleteGroupModal}
                deleteCallBack={deleteSelectedGroup}
                target="ModuleList"
              />
            )}

            {isLoading && (
              <Backdrop>
                <LoadingState />
              </Backdrop>
            )}

            {displaySuccessful && (
              <ProcessSuccessfulModal
                closeModal={handleCloseProcess}
                action={"Deleted"}
              />
            )}

            <div className="w-full h-full flex flex-col px-2 phone:overflow-y-auto">
              <div className="h-[10%] flex items-center text-[#3C3C3C] text-[24px] font-bold">
                User Groups
              </div>

              <div className={styles.topPane}>
                <div className="w-full h-[42px]  phone:w-full phone:h-full">
                  <div className="w-[40%] phone:w-full  h-[100%]  phone:h-[42px] flex justify-between  ">
                    <div className="w-[85%] pl-5 flex items-center   phone:mr-2 text-black800 hover:border-blue800 focus:border-[2px] focus:border-primaryTwo50 border rounded-lg relative z-10">
                      {searchTerm === "" ? (
                        <SearchIcon usage={"inputField"} />
                      ) : null}
                      <input
                        type="text"
                        onChange={({ target }) => {
                          setSearchTerm(target.value);
                          searchGroup(target.value);
                        }}
                        value={searchTerm}
                        className={styles.searchInput}
                      />
                    </div>
                    <div className="w-12 h-full  bg-[#4856DD] rounded-md flex justify-center items-center cursor-pointer ">
                      <SearchButtonWhite />
                    </div>
                  </div>
                </div>

                <div className="h-[32px] w- phone:w-full ">
                  <Button
                    variant="saasPrimaryBlue"
                    onClick={() => {
                      Router.push(
                        "/admin-portal/user-management/user-group/create-user-group"
                      );
                    }}
                    width={isMobile ? "full" : "normal"}
                    id="createNewUserButton"
                  >
                    <span className="w-full flex items-center justify-center">
                      <img
                        src="/icons/plusWhite.svg"
                        className="w-4 h-4 mr-2"
                        alt=""
                      />
                      <span className="whitespace-nowrap">Create Groups</span>
                      <span className="w-4" />
                    </span>
                  </Button>
                </div>
              </div>

              <div className="w-full bg-white h-[80%] phone:h-auto mt-2 rounded-[8px] flex flex-col gap-y-[24px] justify-center items-center">
                <div className={styles.batchDeleteArea}>
                  <span className="text-[14px] text-[#555555] ">
                    {checkedLength} of {currentuserGroup.length} selected
                  </span>
                  <div className="w-[112px] h-[32px]">
                    <div
                      className={`${
                        checkedLength > 0
                          ? ""
                          : "opacity-25 pointer-events-none"
                      }`}
                    >
                      {checkedLength > 0 ? (
                        <Button
                          variant="courseBatchDeleteActive"
                          onClick={() => {
                            setBatchDelete(true);
                            setDisplayDeleteGroupModal(true);
                          }}
                        >
                          <span className="flex items-center">
                            <WhiteTrash />
                            <span>Delete</span>
                          </span>
                        </Button>
                      ) : (
                        <Button variant="courseBatchDelete">
                          <span className="flex items-center">
                            <WhiteTrash />
                            <span>Delete</span>
                          </span>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
                {!isMobile ? (
                  <table
                    className={`w-[95%]  phone:w-0 phone:h-0 phone:invisible  text-sm`}
                  >
                    <thead className="w-full bg-[#F9FAFB]  flex">
                      <tr className="w-[100%] h-12 flex items-center bg-[#F9FAFB] border-b text-[#3C3C3C] ">
                        <th className="w-[7%] flex justify-center ">
                          <CheckBox
                            id={`checkAllUsersDesktop`}
                            state="default"
                            checked={false}
                            getCheckedElement={batchSelecte}
                          />
                        </th>
                        <th className="w-[35.5%] text-left">GROUPS</th>
                        <th className="w-[15%] text-left">LEARNERS</th>
                        <th className="w-[15%] text-left">COURSES</th>
                        <th className="w-[15%] text-left">DATE ADDED</th>
                        <th className="w-[10%] text-center">ACTION</th>
                      </tr>
                    </thead>
                    <tbody
                      className={`flex flex-col overflow-y-scroll w-full h-[39vh]
                                                }`}
                    >
                      {currentuserGroup.length > 0
                        ? currentuserGroup.map(
                            (group: any, indexMain: number) => (
                              <tr className="w-[100%] flex items-center py-2 border-b text-[#7B7B7B] ">
                                <td className="w-[7%] flex justify-center">
                                  <CheckBox
                                    id={`${indexMain}`}
                                    state="default"
                                    checked={checkedState[indexMain]}
                                    getCheckedElement={setCheckedElement}
                                  />
                                </td>

                                <td
                                  className="w-[37%] cursor-pointer  hover:text-blue500 hover:underline"
                                  onClick={() => {
                                    localStorage.setItem("groupId", group.id);
                                    setGroupId(group.id);
                                    Router.push(
                                      "/admin-portal/user-management/user-group/usergroup-list/learners"
                                    );
                                  }}
                                >
                                  {group.title}
                                </td>
                                <td className="w-[15%] pl-6">
                                  {group.learners}
                                </td>
                                <td className="w-[15%] pl-6">{group.course}</td>
                                <td className="w-[15%] ">
                                  {moment(group.date).format("MMM D, YYYY")}
                                </td>
                                <td className="w-[10%]">
                                  <div className="w-[100%] flex justify-center">
                                    <div
                                      className="w-6 h-6 cursor-pointer"
                                      tabIndex={0}
                                      role="button"
                                      onKeyDown={() => {}}
                                      onClick={() => {
                                        localStorage.setItem(
                                          "groupId",
                                          group.id
                                        );
                                        setGroupId(group.id);
                                        Router.push(
                                          "/admin-portal/user-management/user-group/usergroup-list/learners"
                                        );
                                        // displayUpdateTaskPage(group.id);
                                      }}
                                    >
                                      <img
                                        src="/icons/editQuestionButton.png"
                                        width={32}
                                        height={32}
                                        alt=""
                                      />
                                    </div>
                                    <div
                                      className="w-6 h-6 ml-4 cursor-pointer"
                                      tabIndex={0}
                                      role="button"
                                      onKeyDown={() => {}}
                                      onClick={() => {
                                        setGroupId(group.id);
                                        setBatchDelete(false);
                                        setDisplayDeleteGroupModal(true);
                                      }}
                                    >
                                      <img
                                        src="/icons/deleteQuestionButton.png"
                                        width={32}
                                        height={32}
                                        alt=""
                                      />
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )
                          )
                        : null}
                    </tbody>
                  </table>
                ) : (
                  isMobile && (
                    <div className="w-full ">
                      <table className={`w-full text-sm`}>
                        <thead className="w-full bg-[#F9FAFB]  flex">
                          <tr className="w-[100%] px-2  h-12 flex items-center bg-[#F9FAFB] border-b text-[#3C3C3C] ">
                            <th className="w-[7%] flex justify-center ">
                              <CheckBox
                                id={`checkAllUsersDesktop`}
                                state="default"
                                checked={false}
                                getCheckedElement={batchSelecte}
                              />
                            </th>
                            <th className="w-[63%] text-left">GROUPS</th>
                            <th className="w-[30%] text-left">DATE ADDED</th>
                          </tr>
                        </thead>
                        <tbody
                          className={`flex flex-col overflow-y-scroll w-full h-[39vh]
                                                }`}
                        >
                          {currentuserGroup.length > 0
                            ? currentuserGroup.map(
                                (group: any, indexMain: number) => (
                                  <tr className="w-[100%] px-2 flex items-center py-2 border-b text-[#7B7B7B] ">
                                    <td className="w-[7%] flex justify-center">
                                      <CheckBox
                                        id={`${indexMain}`}
                                        state="default"
                                        checked={checkedState[indexMain]}
                                        getCheckedElement={setCheckedElement}
                                      />
                                    </td>

                                    <td
                                      className="w-[63%] cursor-pointer  hover:text-blue500 hover:underline"
                                      onClick={() => {
                                        localStorage.setItem(
                                          "groupId",
                                          group.id
                                        );
                                        setGroupId(group.id);
                                        Router.push(
                                          "/admin-portal/user-management/user-group/usergroup-list/learners"
                                        );
                                      }}
                                    >
                                      {group.title}
                                    </td>
                                    <td className="w-[30%] ">
                                      {moment(group.date).format("MMM D, YYYY")}
                                    </td>
                                  </tr>
                                )
                              )
                            : null}
                        </tbody>
                      </table>
                    </div>
                  )
                )}

                <div className="w-full px-8 phone:h-auto flex justify-between items-center phone:justify-center phone:flex-col">
                  <span className="text-neutral-800 text-sm font-bold">
                    {`${currentuserGroup.length} Groups`}
                  </span>
                  <Pagination
                    currentPage={currentPage}
                    listOfItems={
                      searchTerm !== "" ? currentuserGroup : userGroupAvailable
                    }
                    itemsPerPage={itemsPerPage}
                    setCurrentPage={setCurrentPage}
                    setItemsPerPage={setItemsPerPage}
                    loadUserOption={loadGroupOption}
                    isMobile={isMobile}
                    loadUserOptionFromArrow={loadGroupOptionFromArrow}
                  />
                </div>
              </div>
            </div>
          </div>
        </UserDetailContext.Provider>
      </Navigation>
    );
  }
  return (
    <Backdrop>
      <LoadingState />
    </Backdrop>
  );
}

export default UserGroupList;
