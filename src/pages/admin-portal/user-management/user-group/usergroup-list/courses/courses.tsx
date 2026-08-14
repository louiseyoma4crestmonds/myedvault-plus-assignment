import { useEffect, useState } from "react";
import Router from "next/router";
// import Script from "next/script";
import dynamic from "next/dynamic";
import Image from "next/image";
import moment from "moment";
import {
  getAllUserGroup,
  getCoursesByGroup,
  getSessionDetails,
  getUserGroupById,
  removeCourseFromGroup,
} from "src/pages/api/user";
// import { tawkLink } from "src/services/connection";
import { UserDetailContext, UserInterface } from "@/admin/Contexts/context";
import Navigation from "@/admin/organisms/Navigation";
import Backdrop from "@/admin/molecules/Backdrop";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import Button from "@/admin/atoms/Button";
// import Pagination from "@/sharedComponents/molecules/Pagination";
import WhiteTrash from "@/admin/atoms/Icons/WhiteTrash";
import CreateUserGroupModal from "@/admin/molecules/CourseManagerComponents/CreateUserGroupModal";

// import DeleteGroupModal from "./DeleteGroupModal";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";

import DeleteGroupModal from "../DeleteGroupModal";
import styles from "./courses.module.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

function UserGroupCourses(): JSX.Element {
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
  const [userGroupCourses, setUserGroupCourses] = useState([]);
  // const [searchTerm, setSearchTerm] = useState("")
  // const [groupId, setGroupId] = useState(0)
  const [displayDeleteGroupModal, setDisplayDeleteGroupModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [displaySuccessful, setDisplaySuccessful] = useState(false);
  const [displayGroupModal, setDisplayGroupModal] = useState(false);
  const [userGroupAvailable, setUserGroupAvailable] = useState([]);
  const [courseId, setCourseId] = useState();
  const [showSelectDropDown, setShowSelectedDropDown] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Courses");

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

        getCoursesByGroup(
          response.user.user.token.token.userData.data[0].token,
          Number(localStorage.getItem("groupId"))
        ).then((courseResponse) => {
          console.log("FFFFFFFFFFFFFF", courseResponse);
          setUserGroupCourses(courseResponse.data.learners);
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

  const removeSelectedCourse = () => {
    setIsLoading(true);
    removeCourseFromGroup(
      Number(courseId),
      userDetailMain.userToken,
      userGroup[0].title
    ).then(() => {
      getCoursesByGroup(
        userDetailMain.userToken,
        Number(localStorage.getItem("groupId"))
      ).then((courseResponse) => {
        setIsLoading(false);
        setDisplaySuccessful(true);

        if (courseResponse.data.learners.length > 0) {
          setUserGroupCourses(courseResponse.data.learners);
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

  function viewCourse(courseIdNew: string, titleNew: string) {
    // localStorage.clear();
    localStorage.setItem("editCourseId", `${courseIdNew}`);
    localStorage.setItem("courseTitle", `${titleNew}`);
    Router.push(
      {
        pathname: "/admin-portal/course-library/course/course-modules",
      },
      "/admin-portal/course-library/course/course-modules"
    );
  }

  if (pageReady) {
    return (
      <Navigation
        activeNavigationPaneItem={"user-management"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="user-group"
        breadCrumbs={navMenuItem}
        title="User Group Courses - Admin"
      >
        <UserDetailContext.Provider value={userDetailMain}>
          {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
          <div className={styles.frame}>
            {displayDeleteGroupModal && (
              <DeleteGroupModal
                setShowDeleteModal={setDisplayDeleteGroupModal}
                deleteCallBack={removeSelectedCourse}
                target="Courses"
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

            <div className="w-full h-full flex flex-col px-4 phone:px-2">
              <div className="phone:w-full h-[10%] flex phone:flex-col phone:h-auto justify-between phone:justify-start phone:items-start items-center ">
                <span className="text-[#3C3C3C] text-[24px] font-bold">
                  {userGroup[0].title}
                </span>
                <Button
                  variant="secondaryPrimaryTwo500"
                  width={isMobile ? "full" : "normal"}
                  onClick={() => {
                    setDisplayGroupModal(true);
                  }}
                >
                  <p className="px-2 phone:text-center phone:w-full flex phone:justify-center items-center gap-x-2">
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
                    className="px-[24px] h-[40px] cursor-pointer text-[#7B7B7B] px-[24px] py-[8px]"
                    onClick={() => {
                      Router.push(
                        "/admin-portal/user-management/user-group/usergroup-list/learners"
                      );
                    }}
                    onKeyDown={() => {}}
                    tabIndex={0}
                    role="button"
                  >
                    Learners
                  </div>
                  <span
                    className="h-[40px] cursor-pointer px-[24px] py-[8px] text-white bg-[#4856DD] rounded-[4px]"
                    onClick={() => {
                      Router.push(
                        "/admin-portal/user-management/user-group/usergroup-list/courses"
                      );
                    }}
                    role="button"
                    tabIndex={0}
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
                        tabIndex={0}
                        role="button"
                        onKeyDown={() => {}}
                        onClick={() => {
                          setShowSelectedDropDown(!showSelectDropDown);
                        }}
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

              {userGroupCourses.length > 0 ? (
                <div className="w-full bg-white h-[70%] phone:h-auto phone:pb-6  mt-2 rounded-[8px] flex flex-col gap-y-[24px] justify-center items-center">
                  <div className={styles.batchDeleteArea}>
                    <span className="text-[14px] text-[#555555] ">
                      {checkedLength} of {userGroupCourses.length} selected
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
                          <th className="w-[53%] text-left">COURSES</th>
                          <th className="w-[30%] text-left">DATE ADDED</th>
                          <th className="w-[15%] ">ACTION</th>
                        </tr>
                      </thead>
                      <tbody
                        className={`flex flex-col overflow-y-scroll w-full h-[39vh]
                                                }`}
                      >
                        {userGroupCourses.length > 0
                          ? userGroupCourses.map((course: any) => (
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
                                  className="w-[53%] cursor-pointer  hover:text-blue500 hover:underline"
                                  onClick={() => {
                                    viewCourse(course.course_id, course.title);
                                  }}
                                >
                                  {course.title}
                                </td>
                                <td className="w-[30%] pl-4">
                                  {moment(course.date).format("MMM D, YYYY")}
                                </td>
                                <td className="w-[15%] ">
                                  <div className="pl-8 flex justify-center">
                                    <div
                                      className="w-[81px] h-[29px] rounded-[4px] cursor-pointer border-[1px] border-[#FF2728] text-[#FF2728] px-[16px] py-[4px]"
                                      onClick={() => {
                                        setCourseId(course.course_id);
                                        setDisplayDeleteGroupModal(true);
                                      }}
                                      tabIndex={0}
                                      role="button"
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
                        <div className="w-[70%] ">COURSES</div>
                        <div className="w-[30%]">DETAILS</div>
                      </div>

                      {userGroupCourses.length > 0
                        ? userGroupCourses.map((course: any) => (
                            <div className="w-full flex  h-[80px] px-3 py-4 flex items-center">
                              <div
                                className="w-[70%] text-[#4856DD] underline "
                                onClick={() => {
                                  viewCourse(course.course_id, course.title);
                                }}
                                tabIndex={0}
                                role="button"
                                onKeyDown={() => {}}
                              >
                                {course.title}
                              </div>

                              <div className="w-[30%] h-full flex flex-col justify-between">
                                <div className="w-full text-[#262626] text-[14px]">
                                  {" "}
                                  {moment(course.date).format("MMM D, YYYY")}
                                </div>
                                <div
                                  className="w-[81px] h-[29px] flex justify-center items-center rounded-[4px] cursor-pointer border-[1px] border-[#FF2728] text-[#FF2728] "
                                  onClick={() => {
                                    setCourseId(course.course_id);
                                    setDisplayDeleteGroupModal(true);
                                  }}
                                  tabIndex={0}
                                  role="button"
                                  onKeyDown={() => {}}
                                >
                                  Remove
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
                      src={"/icons/courseLibraryIcons/user-management/user.svg"}
                      width={96}
                      height={96}
                      alt=""
                    />
                  </div>
                  <div className="w-full text-[#3C3C3C] phone:text-[24px] text-[32px] font-bold text-center">
                    No Course Added Yet
                  </div>
                  <div className="text-[24px] text-[#818181] phone:text-[16px] text-center">
                    After you added one, it will appear <br /> here.
                  </div>
                </div>
              )}

              <div className="w-full flex mt-2 h-[32px] justify-between items-center phone:justify-center phone:flex-col">
                <span className="text-neutral-800 text-sm font-bold">
                  {` Groups`}
                </span>
                {/* <Pagination
                  isMobile={isMobile}
                  currentPage={currentPage}
                  listOfItems={}
                  itemsPerPage={itemsPerPage}
                  setCurrentPage={setCurrentPage}
                  setItemsPerPage={setItemsPerPage}
                  loadUserOption={loadTaskOption}
                /> */}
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

export default UserGroupCourses;
