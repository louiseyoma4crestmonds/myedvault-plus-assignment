import Router from "next/router";
import styles from "./CourseTabs.module.css";

export interface BtnVariant {
  title: string;
  bntActive: boolean;
  href: string;
}

export type CourseTabsTabProp = {
  btnList: BtnVariant[];
  //   callBack: (arg: any) => void;
  //   getViewArea: (arg: string) => void;
  page: string;
};

function CourseTabs(props: CourseTabsTabProp): JSX.Element {
  const {
    btnList,
    // callBack,
    // getViewArea
    page,
  } = props;

  return (
    <div className={styles.frame}>
      {btnList.map((btn, index) => (
        <div
          className={`${styles.Bnt} ${
            btn.bntActive
              ? `border  
              ${
                page === "allcourses"
                  ? styles.allTab
                  : page === "notstarted"
                  ? styles.notStartedTab
                  : page === "inprogress"
                  ? styles.inProgressTab
                  : styles.completedTab
              }  font-medium`
              : "border border-[#C2C2C2] text-[#555555]  font-normal"
          }`}
          onClick={() => {
            Router.push(
              {
                pathname: btn.href,
              },
              btn.href
            );
          }}
          id={`knowledgeTab${index}`}
          tabIndex={0}
          onKeyDown={() => {}}
          role="button"
        >
          {btn.title}
        </div>
      ))}
    </div>
  );
}

export default CourseTabs;
