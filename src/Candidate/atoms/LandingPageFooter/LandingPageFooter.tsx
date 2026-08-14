import Image from "next/image";
import { useRouter } from "next/router";

import whiteCrestlearn from "../../../public/icons/whiteCrestlearn.svg";
import facebook from "../../../public/icons/facebook.png";
import instagam from "../../../public/icons/instagam.png";
import twitter from "../../../public/icons/twitter.png";
import linkedin from "../../../public/icons/linkedin.png";
import styles from "./LandingPageFooter.module.css";
import Button from "../Button";

function LandingPageFooter() {
  const router = useRouter();
  return (
    <div className={styles.landingpageFooterContainer}>
      <div className={styles.landingpageInsideFooter}>
        <div>
          <div
            tabIndex={0}
            role="button"
            onKeyPress={() => {}}
            onClick={() => {
              router.push({ pathname: "/" });
            }}
            className="cursor-pointer"
          >
            <Image src={whiteCrestlearn} alt="logo" />
          </div>

          <p className={styles.landingpageFooterText}>
            Make agile A way of life
          </p>
          <div className={styles.landingpageFooterIcons}>
            <Image src={instagam} alt="instagram" />
            <Image src={linkedin} alt="linkedin" />
            <Image src={twitter} alt="twitter" />
            <Image src={facebook} alt="facebook" />
          </div>
        </div>
        <div className="mt-6">
          <p className="text-lg font-normal text-crest-white  opacity-60">
            Subscribe to our Newsletter
          </p>
          <div className="mt-4 flex flex-col laptop:gap-x-2  gap-y-4 laptop:gap-y-0 desktop:gap-y-0 plasma-gap-y-0  laptop:flex-row desktop:flex-row plasma:flex-row">
            <div className="laptop:self-center">
              <input className={styles.landingpageFooterInput} />
            </div>
            <div className="">
              <div className="w-full">
                <Button id="subscribe" variant="secondaryRed500" width="medium">
                  <span className="w-full text-center">Subscribe</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPageFooter;
