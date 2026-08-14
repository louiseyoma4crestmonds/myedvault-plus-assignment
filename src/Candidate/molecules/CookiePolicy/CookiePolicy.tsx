import { useOnClickOutside } from "usehooks-ts";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { CookiesPolicyType } from "src/services/dataTypeDefinition.type";
import styles from "./CookiePolicy.module.css";
import Backdrop from "../Backdrop";

function CookiePolicy(props: CookiesPolicyType): JSX.Element {
  const {
    setDisplayCookiesPolicy,
    setRegisterCookies,
    setDisplayPolicyPopup,
    setCookiesState,
  } = props;
  const innerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(innerFrame, () => {
    setDisplayPolicyPopup(false);
  });

  const declineCookiePolicy = () => {
    setCookiesState("declined");
    setRegisterCookies(false);
    setDisplayCookiesPolicy(false);
    setDisplayPolicyPopup(false);
  };

  const acceptCookiePolicy = () => {
    setCookiesState("accepted");
    setRegisterCookies(true);
    setDisplayCookiesPolicy(false);
    setDisplayPolicyPopup(false);
  };

  return (
    <Backdrop>
      <div className={styles.mainFrame}>
        <div className={styles.frame} ref={innerFrame}>
          <div className={styles.closeButton}>
            <Image
              src="/images/xSign3.png"
              width={15}
              height={15}
              alt="closeBtn"
              className="cursor-pointer"
              onClick={() => {
                setDisplayPolicyPopup(false);
              }}
            />
          </div>
          <div className={styles.textFrame}>
            <div className={styles.topHeading}>Cookies used on the website</div>
            <div>Here is a list of how we use cookies on the CrestAgile</div>
            <div className={styles.topHeading2}>Google analytics</div>
            <div className={styles.textBody}>
              We use Google Analytics to carry out statistical analysis of page
              use, page interactions and paths through the website to evaluate
              and develop our website. This is known as &apos;digital
              analytics&apos;. We may also record certain information that
              customers provide during a Website Purchase or other process.
            </div>
            <div className={styles.textBody}>
              This information allows us to understand individual behaviours and
              needs more accurately. For more information how Google uses the
              data collected via this service, see here:{" "}
              <Link href={"http://www.google.com/policies/privacy/partners"}>
                <a className="text-crest-deep-blue underline break-all">
                  http://www.google.com/policies/privacy/partners/
                </a>
              </Link>
            </div>
            <div className={styles.textBody}>
              To opt out of being tracked via Google Analytics, you can also use
              Google&apos;s opt-out browser add-on:
              <Link href={"http://www.google.com/dlpage/gaoptout"}>
                <a className=" text-crest-deep-blue underline break-all ">
                  http://www.google.com/dlpage/gaoptout
                </a>
              </Link>
            </div>
            <div className={styles.buttonFrame}>
              <button
                type="button"
                className={styles.buttonStyle1}
                onClick={declineCookiePolicy}
              >
                {" "}
                Decline
              </button>
              <button
                type="button"
                className="w-36 h-10 bg-crest-orange rounded-lg font-bold text-crest-white text-lg hover:bg-crest-red"
                onClick={acceptCookiePolicy}
              >
                {" "}
                Accept
              </button>
            </div>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default CookiePolicy;
