import Image from "next/image";
import Link from "next/link";
import Router from "next/router";
import GL from "../../../public/icons/GL.png";
import tick from "../../../public/icons/tick.png";
import Button from "../Button";
import styles from "./LandingpageFirstSection.module.css";

function LandingpageFirstSection() {
  return (
    <div className={styles.landingpageFirstsectionContainer}>
      <div className={styles.landingpageFirstsectionLeft}>
        <div className={styles.landingpageFirstsectionTitle}>
          The best way to learn agile
        </div>
        <p className={styles.landingpageFirstsectionText}>
          Crestlearn offers a wholesome learning experience that is equally
          efficient, with practical assignments that ensures you master the
          principles of Agile and Scrum
        </p>

        <div>
          <div className="flex gap-2 phone:flex-col ">
            <Link href="#pricing">
              <Button
                id="freeTrial"
                variant="secondaryRed500"
                onClick={() => {
                  Router.push({
                    pathname: "/registration/FreeAccountRegistration",
                    query: { package: "FREE" },
                  });
                }}
              >
                <span className="w-full text-center">Enjoy the free trial</span>
              </Button>
            </Link>
            <Button
              id="signIn"
              onClick={() => {
                Router.replace("/sign-in");
              }}
              variant="secondaryRed500"
            >
              <span className="w-full text-center">Sign-in to dashboard</span>
            </Button>
          </div>
          <div className={styles.landingpageFirstSectionLower}>
            <Image src={tick} alt="tick" />
            <span>Watch quality educative videos</span>
            <Image src={tick} alt="tick" />
            <span>Participate in test & quizzes</span>
          </div>
        </div>
      </div>
      <div className={styles.landingpageFirstsectionRight}>
        <Image src={GL} alt="gl" />
      </div>
    </div>
  );
}

export default LandingpageFirstSection;
