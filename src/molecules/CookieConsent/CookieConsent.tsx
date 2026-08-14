import CookieConsentTitle from "@/atoms/CookieConsentTitle";
import CookieConsentDescription from "@/atoms/CookieConsentDescription";
import CookieConsentAcceptButton from "@/atoms/CookieConsentAcceptButton";
import CookieConsentDeclineButton from "@/atoms/CookieConsentDeclineButton";
import styles from "./CookieConsent.module.css";

export default function CookieConsent(): JSX.Element {
  return (
    <div className={styles.modal}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <CookieConsentTitle />
          <CookieConsentDescription />
        </div>
        <div className={styles.actions}>
          <CookieConsentAcceptButton />
          <CookieConsentDeclineButton />
        </div>
      </div>
    </div>
  );
}
