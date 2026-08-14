import { useRouter } from "next/router";
import { destroyCookie, parseCookies } from "nookies";
import apiCall from "../../helpers/apiCall";
import { LogoutButtonProps } from "./LogoutButton.types";
import styles from "./LogoutButton.module.css";

export default function LogoutButton({ className }: LogoutButtonProps) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const cookies = parseCookies();
      const token = cookies.token;

      if (token) {
        await apiCall(
          "/users/logout",
          "POST",
          { all_sessions: false },
          { Authorization: `Token ${token}` }
        );
      }
    } catch {
      // proceed with local cleanup regardless
    }

    localStorage.clear();
    destroyCookie(null, "token", { path: "/" });
    destroyCookie(null, "email", { path: "/" });
    destroyCookie(null, "has_chat_history", { path: "/" });
    // router.push("/assignment/sign-in");
    router.push("/chats/signin");
  };

  return (
    <button
      type="button"
      className={`${styles.button} ${className ?? ""}`}
      onClick={handleLogout}
      data-cy="logout-button"
    >
      Logout
    </button>
  );
}
