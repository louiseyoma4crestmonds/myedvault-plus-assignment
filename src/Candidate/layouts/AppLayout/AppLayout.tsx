import dynamic from "next/dynamic";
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
import { getUserScore } from "src/pages/api/course-manager";
import { AppLayoutProps } from "./AppLayout.types";
import styles from "./AppLayout.module.css";
import menuIcon from "../../../../public/icons/menuIcon.svg";

const Navigation = dynamic(() => import("src/Candidate/molecules/Navigation"));

function AppLayout(props: AppLayoutProps): JSX.Element {
  const { data: session, status } = useSession();
  const { noNavigation = false, children, userData, pageTitle, title } = props;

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
  }, [status]);

  useEffect(() => {
    if (session?.user.user.token.token.userToken !== undefined) {
      getUserScore(0, session?.user.user.token.token.userToken)
        .then((res) => {
          if (res?.data?.message) {
            setScore(res?.data?.total_score);
          }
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
            `${response.data.data.first_name} ${
              response.data.data.last_name.trim().split(" ")[0][0]
            }`
          );
        })
        .catch(async () => {
          await signOut({ callbackUrl: "/admin-portal/onboarding/sign-in" });
        });
    }
  }, [sessionToken, sessionEmail]);

  if (status === "authenticated") {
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
              <Navigation setOpen={setOpen} userData={userData?.data} />
            ) : null}
          </div>

          <div className={styles.navTop}>
            <Link href="/">
              <a className={styles.sidebarBrand}>
                <Image
                  src="/logo-light.svg"
                  alt="MyEdVault"
                  width={166}
                  height={37}
                />
              </a>
            </Link>
            <div className="self-center flex-1 min-w-0">
              <CrestlearnNavArea
                userScore={score}
                userName={usersName}
                userRole={role}
              />
            </div>

            <div
              id="menuIcon"
              className="laptop:hidden relative self-center"
              onClick={toggleMenu}
              onKeyDown={toggleMenu}
              role="button"
              tabIndex={0}
            >
              <Image src={menuIcon} width={30} height={30} alt="menu" />
            </div>
          </div>
          <main className={mainClassName}>
            <div className={styles.counterOutter1}>
              <div className={styles.counterOutter}>
                <div className="h-full w-full mb-4">
                  <div />
                </div>
              </div>
              <div className="hidden tablet:inline-block laptop:inline-block desktop:inline-block w-[30%]">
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
