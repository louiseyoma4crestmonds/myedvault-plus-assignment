import { useEffect, useState } from "react";
import Head from "next/head";
import classNames from "classnames";
import Image from "next/future/image";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import Router from "next/router";
import { getProfileData } from "src/pages/api/user";
import CrestlearnNavArea from "src/Candidate/molecules/CrestlearnNavArea";
import PageTitle from "src/Candidate/atoms/PageTitle";
import Navigation from "src/Candidate/molecules/Navigation/Course-Library/Navigation";
import { getUserScore } from "src/pages/api/course-manager";
// import menuIcon from "public/icons/menuIcon.svg";

import { AppLayoutProps } from "./AppLayout.types";
import styles from "./AppLayout.module.css";

function AppLayout(props: AppLayoutProps): JSX.Element {
  const { data: session, status } = useSession();
  const { noNavigation = false, children, userData, pageTitle, title } = props;

  console.log(userData);

  const [open, setOpen] = useState(false);
  const [score, setScore] = useState<any>(0);
  const [usersName, setUsersName] = useState<any>();
  const [role, setRole] = useState<any>("");

  const toggleMenu = () => {
    setOpen(!open);
  };

  const mainClassName = classNames({
    [styles.appMainWrapperWithNavigation]: !noNavigation,
  });

  const sessionEmail: string = session?.user.user.token.token.email;
  const sessionToken: string = session?.user.user.token.token.userToken;

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/sign-in");
      console.log(setRole, setScore);
    }
    if (status === "authenticated") {
      if (session?.user.user.token.token.isFirstTime === true) {
        Router.replace("/candidate/change-password/change-password");
      }
    }
  }, [status]);

  useEffect(() => {
    if (session?.user.user.token.token.userToken !== undefined) {
      getUserScore(0, session?.user.user.token.token.userToken)
        .then((res) => {
          setScore(res?.data?.total_score);
        })
        .catch(async () => {
          await signOut({ callbackUrl: "/admin-portal/onboarding/sign-in" });
        });
    }
  }, [sessionEmail, sessionToken]);

  useEffect(() => {
    if (sessionToken !== undefined && sessionEmail !== undefined) {
      getProfileData(sessionToken, sessionEmail)
        .then((response: any) => {
          setUsersName(
            `${response.data.data.first_name} ${response.data.data.last_name}`
          );
        })
        .catch(async () => {
          await signOut({ callbackUrl: "/admin-portal/onboarding/sign-in" });
        });
    }
  }, [sessionToken, sessionEmail]);

  if (
    status === "authenticated" &&
    session?.user.user.token.token.isFirstTime === false
  ) {
    return (
      <>
        <Head>
          <title>{title} | Myedvault</title>
          <meta
            name="description"
            content="MyEdvault is an all-in-one SaaS training platform for hosting online courses and e-learning services. Simplify training with one integrated solution"
          />
          <meta
            name="keywords"
            content="SaaS training platform, MyEdvault,online training, schools, e-learning, online courses, manage courses, track learning progress, learning"
          />
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>

        <div className={styles.appWrapper}>
          <PageTitle title={"MyEdVault-" + pageTitle} />
          <div
            className={`${
              open === true ? `${styles.isOpen} ` : `${styles.isOpenFalse}`
            }`}
          >
            {!noNavigation ? (
              <Navigation
              // setOpen={setOpen}
              // userData={userData?.data}
              // pageTitle=""
              />
            ) : null}
          </div>

          <div className={styles.navTop}>
            <Link href="/">
              <a className={styles.sidebarBrand}>
                <Image
                  src="/logo-light.svg"
                  alt="MyEdVault"
                  width={140}
                  height={32}
                />
              </a>
            </Link>
            <div className="flex items-center gap-x-3 shrink-0">
              <CrestlearnNavArea
                userScore={score}
                userName={usersName}
                userRole={role}
              />
              <div
                id="menuIcon"
                className="laptop:hidden self-center cursor-pointer p-1"
                onClick={toggleMenu}
                onKeyDown={toggleMenu}
                role="button"
                tabIndex={0}
              >
                <div className="flex flex-col gap-y-[5px]">
                  <div className="w-6 h-[2px] bg-[#262626] rounded-full" />
                  <div className="w-6 h-[2px] bg-[#262626] rounded-full" />
                  <div className="w-6 h-[2px] bg-[#262626] rounded-full" />
                </div>
              </div>
            </div>
          </div>
          <main className={mainClassName}>
            <div className={styles.counterOutter1}>
              <div className={styles.counterOutter}>
                <div className="h-full w-full mb-4">
                  <div />
                </div>
              </div>

              <div className="w-full phone:hidden tablet:hidden ">
                <CrestlearnNavArea
                  userScore={score}
                  userName={usersName}
                  userRole={role}
                />
              </div>
            </div>
            {children}
          </main>
        </div>
      </>
    );
  }
  return <div> loading..............</div>;
}

export default AppLayout;
