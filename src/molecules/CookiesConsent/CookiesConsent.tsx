import Image from "next/image";
import { CookiesPolicyType } from "../../services/dataTypeDefinition.type";
import styles from "./CookiesConsent.module.css";

function CookiesConsent(props: CookiesPolicyType): JSX.Element {
  const {
    setDisplayCookiesPolicy,
    setRegisterCookies,
    setDisplayPolicyPopup,
    setCookiesState,
  } = props;

  const openCookiePolicy = () => {
    setDisplayPolicyPopup(true);
  };

  const declineCookiePolicy = () => {
    setCookiesState("declined");
    setRegisterCookies(false);
    setDisplayCookiesPolicy(false);
  };

  const acceptCookiePolicy = () => {
    setCookiesState("accepted");
    setRegisterCookies(true);
    setDisplayCookiesPolicy(false);
  };

  return (
    <div className={styles.frame}>
      <div className={styles.innerFrame}>
        <div className={styles.textFrame}>
          <div>
            <Image
              src="/icons/Privacy.svg"
              alt="Your Privacy"
              width={166}
              height={30}
            />
          </div>
          <div>
            We use cookies and similar technologies to help personalise content,
            tailor and measure ads, and provide a better experience. By clicking
            Accept, you agree to this as outlined in our{"  "}
            <span
              className={styles.policy}
              tabIndex={0}
              role="link"
              onKeyDown={() => {}}
              onClick={() => {
                openCookiePolicy();
              }}
            >
              Cookie Policy
            </span>
            , but by clicking Decline, you reject all cookies.
          </div>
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
            className="w-36 h-14 bg-crest-orange rounded-lg font-bold text-crest-white text-xl"
            onClick={acceptCookiePolicy}
            id="acceptCookieButton"
          >
            {" "}
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
export default CookiesConsent;
