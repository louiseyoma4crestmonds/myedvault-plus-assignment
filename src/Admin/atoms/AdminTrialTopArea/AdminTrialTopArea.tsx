import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { getTenantById } from "src/pages/api/user";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import styles from "./AdminTrialTopArea.module.css";

type AdminTrialTopAreaProp = {
  TextMessage: any;
  isMobile: boolean;
};

function AdminTrialTopArea(props: AdminTrialTopAreaProp): JSX.Element {
  const { data: session } = useSession();

  const { TextMessage, isMobile } = props;

  const [displayTrialModal, setDisplayTrialModal] = useState(false);
  const [isTrialAccount, setIsTrialAccount] = useState(false);

  useEffect(() => {
    getTenantById(
      session?.user.user.token.token.userData.data[0].user.tenant_id
    ).then((res: any) => {
      setIsTrialAccount(res.data.data.is_trial_account);
    });
  });

  return (
    <div
      id="trial-top-section"
      className={`w-full ${isTrialAccount ? "h-auto" : "h-0"}`}
    >
      {displayTrialModal && (
        <TrialAccountUpgradeModal
          closeButton={setDisplayTrialModal}
          isMobile={isMobile}
        />
      )}
      {isTrialAccount && (
        <div className={styles.trialSection}>
          <span className="text-[#555555]">{TextMessage}</span>
          <span
            className="text-[#4856DD]  font-semibold cursor-pointer underline ml-2"
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
            id="trial-top-click-upgrage"
            onClick={() => {
              setDisplayTrialModal(true);
            }}
          >
            Upgrade for Full Access
          </span>
        </div>
      )}
    </div>
  );
}

export default AdminTrialTopArea;
