import { useEffect, useState } from "react";
import Router from "next/router";
import dynamic from "next/dynamic";
import Image from "next/image";
// import Script from "next/script";
import {
  getAllUserGroup,
  getLearnersByGroup,
  getSessionDetails,
  getUserGroupById,
  removeUserFromGroup,
} from "src/pages/api/user";
// import { tawkLink } from "src/services/connection";
import { UserDetailContext, UserInterface } from "@/admin/Contexts/context";
import Navigation from "@/admin/organisms/Navigation";
import Backdrop from "@/admin/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import Button from "@/admin/atoms/Button";
import WhiteTrash from "@/admin/atoms/Icons/WhiteTrash";
import moment from "moment";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import CreateUserGroupModal from "@/admin/molecules/CourseManagerComponents/CreateUserGroupModal";
import DeleteGroupModal from "../DeleteGroupModal";
import styles from "./learners.module.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

function UserGroupLearners(): JSX.Element {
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

  console.log(setCheckedLength);

  const subNavigationItems: any = ["all-user", "user-group"];
  const [userGroup, setUserGroup] = useState<any>([]);
  const [userGroupLearners, setUserGroupLearners] = useState([]);
  // const [searchTerm, setSearchTerm] = useState("")
  // const [groupId, setGroupId] = useState(0)
  const [displayDeleteGroupModal, setDisplayDeleteGroupModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [displaySuccessful, setDisplaySuccessful] = useState(false);
  const [displayGroupModal, setDisplayGroupModal] = useState(false);
  const [userGroupAvailable, setUserGroupAvailable] = useState([]);
  const [userId, setUserId] = useState();
  const [showSelectDropDown, setShowSelectedDropDown] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Learners");

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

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

        getLearnersByGroup(
          response.user.user.token.token.userData.data[0].token,
          Number(localStorage.getItem("groupId"))
        ).then((learnersResponse) => {
          console.log("FFFFF", learnersResponse);
          console.log(">>>>>>>>>>>>>>>>>>>>", learnersResponse.data.learners);
          setUserGroupLearners(learnersResponse.data.learners);
        });

        getUserGroupById(
          response.user.user.token.token.userData.data[0].token,
          Number(localStorage.getItem("groupId"))
        ).then((res) => {
          // console.log("kkkkkkkk",res)
          setUserGroup(res.data.groups);
          setPageReady(true);
        });

        getAllUserGroup(
          response.user.user.token.token.userData.data[0].token
        ).then((res) => {
          setUserGroupAvailable(res.data.groups);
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

  const removeSelectedGroup = () => {
    setIsLoading(true);
    removeUserFromGroup(Number(userId), userDetailMain.userToken).then(() => {
      getLearnersByGroup(
        userDetailMain.userToken,
        Number(localStorage.getItem("groupId"))
      ).then((learnersResponse) => {
        setIsLoading(false);
        setDisplaySuccessful(true);

        if (learnersResponse.data.learners.length > 0) {
          setUserGroupLearners(learnersResponse.data.learners);
          setTimeout(() => {
            setDisplaySuccessful(false);
            setDisplayDeleteGroupModal(false);
          }, 1300);
        } else {
          Router.push(
            "/admin-portal/user-management/user-group/usergroup-list"
          );
        }
      });
    });
  };

  const updateUserGroup = () => {
    getUserGroupById(
      userDetailMain.userToken,
      Number(localStorage.getItem("groupId"))
    ).then((res) => {
      setUserGroup(res.data.groups);
      setTimeout(() => {
        setDisplayGroupModal(false);
      }, 1300);
    });
  };

  if (pageReady) {
    return (
      <Navigation
        activeNavigationPaneItem={"user-management"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="user-group"
        breadCrumbs={navMenuItem}
        title="User Group Learners - Admin"
      >
        <UserDetailContext.Provider value={userDetailMain}>
          {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
          <div className={styles.frame}>
            {displayDeleteGroupModal && (
              <DeleteGroupModal
                setShowDeleteModal={setDisplayDeleteGroupModal}
                deleteCallBack={removeSelectedGroup}
                target="Learners"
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

            {displayGroupModal && (
              <CreateUserGroupModal
                ReactQuill={ReactQuill}
                isMobile={isMobile}
                token={userDetailMain.userToken}
                availableGroup={userGroupAvailable}
                mode={"Edit"}
                target="modal"
                setDisplayModal={setDisplayGroupModal}
                callBack={updateUserGroup}
              />
            )}

            <div className="w-full h-full flex flex-col px-4 phone:px-2 phone:overflow-y-auto">
              <div className="h-[10%] phone:h-auto flex justify-between phone:justify-start phone:flex-col items-center phone:items-start ">
                <span className="text-[#3C3C3C] text-[24px] font-bold phone:py-2">
                  {userGroup[0].title}
                </span>
                <Button
                  variant="secondaryPrimaryTwo500"
                  width={isMobile ? "full" : "normal"}
                  onClick={() => {
                    setDisplayGroupModal(true);
                    // localStorage.clear();
                    // Router.push("/admin-portal/course-library/all-courses");
                  }}
                >
                  <p className="w-full px-2 phone:text-center phone:w-full flex justify-center items-center gap-x-2">
                    <Image
                      src={
                        "/icons/courseLibraryIcons/user-management/edit-2.svg"
                      }
                      width={16}
                      height={16}
                      alt=""
                    />
                    <span>Edit group</span>
                  </p>
                </Button>
              </div>

              {!isMobile && (
                <div className="w-full h-[64px] bg-white rounded-[8px] mt-2 gap-x-[10px] flex items-center px-4 text-[16px] ">
                  <div
                    className="h-[40px] cursor-pointer px-[24px] py-[8px] text-white bg-[#4856DD] rounded-[4px]"
                    onClick={() => {
                      Router.push(
                        "/admin-portal/user-management/user-group/usergroup-list/learners"
                      );
                    }}
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {}}
                  >
                    Learners
                  </div>
                  <span
                    className="px-[24px] h-[40px] cursor-pointer text-[#7B7B7B] px-[24px] py-[8px]"
                    onClick={() => {
                      Router.push(
                        "/admin-portal/user-management/user-group/usergroup-list/courses"
                      );
                    }}
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {}}
                  >
                    Courses
                  </span>
                </div>
              )}

              {isMobile && (
                <div className="w-full relative h-[64px] bg-white rounded-[8px] mt-4 gap-x-[10px] flex flex-col justify-between items-center px-4 text-[16px] ">
                  <div className="w-full h-[34px] mt-2 border border-[#E5E7EB] rounded-[4px] px-[8px] flex justify-between items-center">
                    <span className="flex items-center gap-x-2">
                      <img
                        src="/icons/category.svg"
                        width={16}
                        height={16}
                        alt="category"
                      />
                      <span className="text-[#7B7B7B] text-[12px]">
                        Showing:
                      </span>
                      <span
                        onClick={() => {
                          setShowSelectedDropDown(!showSelectDropDown);
                        }}
                        tabIndex={0}
                        role="button"
                        onKeyDown={() => {}}
                      >
                        {selectedOption}
                      </span>
                    </span>
                    <span
                      className="rotate-180"
                      onClick={() => {
                        setShowSelectedDropDown(!showSelectDropDown);
                      }}
                      tabIndex={0}
                      role="button"
                      onKeyDown={() => {}}
                    >
                      <img
                        src="/icons/arrow-up.svg"
                        width={16}
                        height={16}
                        alt="arrow"
                      />
                    </span>
                  </div>
                  <div className="w-full h-[1px] border border-[#E5E7EB]" />

                  <div
                    id="dropdown_div"
                    className={
                      !showSelectDropDown
                        ? "hidden"
                        : "absolute w-[80%] top-[46px] left-4 max-h-56 p-4 rounded-sm shadow text-base text-white700 bg-white  z-50"
                    }
                  >
                    <div
                      className="w-full h-[40px] px-4 border-b-[#F0F0F0] border-b-[1px] p-1 cursor-pointer text-[#3C3C3C] hover:bg-white100"
                      tabIndex={0}
                      role="button"
                      onKeyDown={() => {}}
                      onClick={() => {
                        setSelectedOption("Learners");
                        setShowSelectedDropDown(!showSelectDropDown);
                        Router.push(
                          "/admin-portal/user-management/user-group/usergroup-list/learners"
                        );
                      }}
                    >
                      Learners
                    </div>
                    <div
                      className="w-full h-[40px]   p-4 cursor-pointer text-[#3C3C3C] hover:bg-white100"
                      tabIndex={0}
                      role="button"
                      onKeyDown={() => {}}
                      onClick={() => {
                        setSelectedOption("Courses");
                        setShowSelectedDropDown(!showSelectDropDown);
                        Router.push(
                          "/admin-portal/user-management/user-group/usergroup-list/courses"
                        );
                      }}
                    >
                      Courses
                    </div>
                  </div>
                </div>
              )}

              {userGroupLearners.length > 0 ? (
                <div
                  className={`w-full bg-white h-[70%] flex flex-col gap-y-[24px]  ${
                    isMobile
                      ? "h-auto pb-6"
                      : "mt-2 rounded-[8px] justify-center items-center"
                  } `}
                >
                  <div className={styles.batchDeleteArea}>
                    <span className="text-[14px] text-[#555555] ">
                      {checkedLength} of {userGroupLearners.length} selected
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
                              //  setShowDeleteModal(true);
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

                  {!isMobile && (
                    <table
                      className={`w-[95%]  phone:w-0 phone:h-0 phone:invisible  text-sm`}
                    >
                      <thead className="w-full bg-[#F9FAFB]  flex">
                        <tr className="w-[100%] h-12 flex items-center bg-[#F9FAFB] border-b text-[#3C3C3C] ">
                          <th className="w-[7%] ">
                            <input
                              type="checkbox"
                              className="w-4 h-4 bg-[#F9FAFB] outline-none accent-crest-purple200"
                              // onChange={({ target }) => {
                              //   //   activateCheck(target.checked);
                              // }}
                            />
                          </th>
                          <th className="w-[43%] text-left">LEARNERS</th>
                          <th className="w-[15%] text-left">STATUS</th>
                          <th className="w-[20%] text-left">DATE ADDED</th>
                          <th className="w-[15%] ">ACTION</th>
                        </tr>
                      </thead>
                      <tbody
                        className={`flex flex-col overflow-y-scroll w-full h-[39vh]
                                                }`}
                      >
                        {userGroupLearners.length > 0
                          ? userGroupLearners.map((learner: any) => (
                              <tr className="w-[100%] flex items-center py-2 border-b text-[#7B7B7B] ">
                                <td className="w-[7%] text-center ">
                                  <input
                                    type="checkbox"
                                    checked={false}
                                    className="w-4 h-4 outline-none accent-crest-purple200"
                                    onChange={() => {}}
                                  />
                                </td>
                                <td
                                  className="w-[43%] cursor-pointer  hover:text-blue500 hover:underline"
                                  onClick={() => {
                                    viewUserDetails(learner.user_email);
                                  }}
                                  tabIndex={0}
                                  role="button"
                                  onKeyDown={() => {}}
                                >
                                  {learner.name}
                                </td>
                                <td className="w-[15%]">
                                  <div className="w-[65px] h-[22px] px-[8px] text-[12px] rounded-[99px] flex items-center justify-center gap-x-[8px] bg-[#EAF5E8]">
                                    <span
                                      className={`w-[8px] h-[8px] ${
                                        learner.active
                                          ? "bg-[#69C380]"
                                          : "bg-[#C2C2C2]"
                                      } rounded-full`}
                                    />
                                    <span
                                      className={`${
                                        learner.active
                                          ? "text-[#009B41]"
                                          : "text-[#555555]"
                                      }`}
                                    >
                                      Active
                                    </span>
                                  </div>
                                </td>
                                <td className="w-[20%] pl-4">
                                  {moment(learner.date).format("MMM D, YYYY")}
                                </td>
                                <td className="w-[15%] ">
                                  <div className="pl-8 flex justify-center">
                                    <div
                                      className="w-[81px] h-[29px] rounded-[4px] cursor-pointer border-[1px] border-[#FF2728] text-[#FF2728] px-[16px] py-[4px]"
                                      onClick={() => {
                                        setUserId(learner.user_id);
                                        setDisplayDeleteGroupModal(true);
                                      }}
                                      role="button"
                                      tabIndex={0}
                                      onKeyDown={() => {}}
                                    >
                                      Remove
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            ))
                          : null}
                      </tbody>
                    </table>
                  )}

                  {isMobile && (
                    <div className="w-full px-2 ">
                      <div className="w-full bg-[#F9FAFB] font-bold flex text-[12px] py-4 px-3">
                        <div className="w-[70%] ">LEARNERS</div>
                        <div className="w-[30%]">DETAILS</div>
                      </div>

                      {userGroupLearners.length > 0
                        ? userGroupLearners.map((learner: any) => (
                            <div className="w-full flex flex-col h-[80px] gap-y-2 px-3 py-4">
                              <div className="w-full flex">
                                <div
                                  className="w-[70%] text-[#4856DD] underline "
                                  onClick={() => {
                                    viewUserDetails(learner.user_email);
                                  }}
                                  tabIndex={0}
                                  role="button"
                                  onKeyDown={() => {}}
                                >
                                  {learner.name}
                                </div>
                                <div className="w-[30%] text-[#262626]">
                                  {" "}
                                  {moment(learner.date).format("MMM D, YYYY")}
                                </div>
                              </div>

                              <div className="w-full  flex justify-between items-center">
                                <div className="w-1/2 ">
                                  <div className="w-[65px] h-[22px] px-[8px] text-[12px] rounded-[99px] flex items-center justify-center gap-x-[8px] bg-[#EAF5E8]">
                                    <span
                                      className={`w-[8px] h-[8px] ${
                                        learner.active
                                          ? "bg-[#69C380]"
                                          : "bg-[#C2C2C2]"
                                      } rounded-full`}
                                    />
                                    <span
                                      className={`${
                                        learner.active
                                          ? "text-[#009B41]"
                                          : "text-[#555555]"
                                      }`}
                                    >
                                      Active
                                    </span>
                                  </div>
                                </div>

                                <div>
                                  <div
                                    className="w-[81px] h-[29px] rounded-[4px] cursor-pointer border-[1px] border-[#FF2728] text-[#FF2728] px-[16px] py-[4px]"
                                    onClick={() => {
                                      setUserId(learner.user_id);
                                      setDisplayDeleteGroupModal(true);
                                    }}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={() => {}}
                                  >
                                    Remove
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))
                        : null}
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className={`w-full bg-white h-[70%] ${
                    isMobile ? "" : "mt-2 rounded-[8px]"
                  } flex flex-col gap-y-[24px] justify-center items-center`}
                >
                  <div className="w-full text-center">
                    <Image
                      src={
                        "/icons/courseLibraryIcons/user-management/no-course.svg"
                      }
                      width={96}
                      height={96}
                      alt=""
                    />
                  </div>
                  <div className="w-full text-[#3C3C3C] text-[32px] phone:text-[24px] font-bold text-center">
                    No Learner Added Yet
                  </div>
                  <div className="text-[24px] phone:text-[16px] text-[#818181] text-center">
                    After you added one, it will appear <br /> here.
                  </div>
                </div>
              )}

              <div className="w-full flex mt-2 h-[32px] justify-between items-center phone:justify-center phone:flex-col">
                <span className="text-neutral-800 text-sm font-bold">
                  {` Groups`}
                </span>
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

export default UserGroupLearners;
