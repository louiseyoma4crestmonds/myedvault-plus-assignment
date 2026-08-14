import Router from "next/router";
import { AdminMenuBarProbs } from "./AdminMenuBar.types";
import styles from "./AdminMenuBar.module.css";

function AdminMenuBar(props: AdminMenuBarProbs): JSX.Element {
  const { navMenuItem } = props;

  const loadPage = (itemClicked: string) => {
    let url = "";
    if (itemClicked === "Home") {
      url = "";
    } else if (itemClicked === "User Management") {
      url = "user-management-page";
    } else if (itemClicked.includes("@")) {
      url = "user-management-page/view-user";
    } else if (itemClicked === "Add User") {
      url = "user-management-page/add-user";
    } else if (itemClicked === "Change Password") {
      url = "user-management-page/change-password";
      return;
    } else if (itemClicked === "Course Manager") {
      url = "course-manager/create-course";
      return;
    } else if (itemClicked === "All Courses") {
      url = "course-manager/all-courses";
      return;
    } else {
      return;
    }

    if (itemClicked.includes("@")) {
      const searchedUser: any = JSON.parse(
        localStorage.getItem("userdetails") + ""
      );
      Router.push(
        {
          pathname: "/" + url,
          query: {
            userId: searchedUser.userId,
            firstName: searchedUser.firstName,
            lastName: searchedUser.lastName,
            isActive: searchedUser.isActive,
            userRole: searchedUser.userRole,
            dateJoined: searchedUser.dateJoined,
            dateExpired: searchedUser.dateExpired,
            createMs365: searchedUser.createMs365,
            ms365AccountStatus: searchedUser.ms365AccountStatus,
            userToken2: searchedUser.userToken2,
            selectedMs365UserId: searchedUser.selectedMs365UserId,
            email: searchedUser.email,
          },
        },
        "/" + url
      );
    } else {
      Router.push(
        {
          pathname: "/" + url,
        },
        "/" + url
      );
    }
  };

  return (
    <div className={styles.frame} id="adminNavbar">
      {navMenuItem.length > 0
        ? navMenuItem.map((items, index) => (
            <div className=" flex items-center whitespace-nowrap">
              <div
                className="cursor-pointer text-sm font-medium"
                tabIndex={0}
                onKeyDown={() => {}}
                role="button"
                onClick={() => {
                  loadPage(items);
                }}
                id={`${items}NavButton`}
              >
                {items}
              </div>
              <div className="h-5 flex items-center">
                {navMenuItem.length - 1 > index ? (
                  <div className="w-5 h-5">
                    <img
                      src="/icons/chevron-right.svg"
                      className={`w-5 h-5 `}
                      alt="menu arrow"
                    />
                  </div>
                ) : null}
              </div>
            </div>
          ))
        : null}
    </div>
  );
}

export default AdminMenuBar;
