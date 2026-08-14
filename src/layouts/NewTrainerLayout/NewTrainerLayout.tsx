import { useEffect } from "react";
import NewTrainerTopNav from "@/molecules/NewTrainerTopNav";
import SideNav from "@/molecules/SideNav";
import MobileSubHeader from "@/molecules/MobileSubHeader";
import {
  connect as wsConnect,
  disconnect as wsDisconnect,
} from "@/services/ws_actions";
import styles from "./NewTrainerLayout.module.css";
import { NewTrainerLayoutProps } from "./NewTrainerLayout.types";

export default function TrainerLayout({
  children,
}: NewTrainerLayoutProps): JSX.Element {
  useEffect(() => {
    const email =
      typeof window !== "undefined"
        ? sessionStorage.getItem("email") || ""
        : "";
    if (email) {
      wsConnect(email);
    }
    return () => {
      wsDisconnect();
    };
  }, []);

  return (
    <div className={styles.topnav}>
      <NewTrainerTopNav />
      <MobileSubHeader />
      <main className={styles.topnav1}>
        <SideNav />
        <div className={styles.topnav2}>{children}</div>
      </main>
    </div>
  );
}
