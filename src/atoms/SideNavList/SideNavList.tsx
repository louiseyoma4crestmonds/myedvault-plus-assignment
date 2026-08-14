import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { getTrainerCourseAssignmentStatus } from "src/services/apiCalls/assignment";
import { getWebSocket } from "@/services/ws";
import { getUnreadMessageCount } from "@/services/ws_actions";
import styles from "./SideNavList.module.css";

export default function SideNavList(): JSX.Element {
  const router = useRouter();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "unread_message_count") {
          if (typeof data.count === "number") {
            setUnreadCount(data.count);
          } else if (typeof data.open_chat_users_count === "number") {
            setUnreadCount(data.open_chat_users_count);
          }
        }
        // Refresh count when messages are marked read
        if (
          data.type === "messages_read_update" ||
          data.type === "messages_unread_update"
        ) {
          getUnreadMessageCount();
        }
      } catch {
        // ignore
      }
    };

    const setup = () => {
      const socket = getWebSocket();
      if (socket) {
        socket.addEventListener("message", handleMessage);
        if (socket.readyState === WebSocket.OPEN) {
          getUnreadMessageCount();
        } else {
          socket.addEventListener("open", getUnreadMessageCount, {
            once: true,
          });
        }
        if (interval) clearInterval(interval);
        return true;
      }
      return false;
    };

    if (!setup()) {
      interval = setInterval(() => {
        if (setup()) clearInterval(interval!);
      }, 500);
    }

    return () => {
      if (interval) clearInterval(interval);
      const socket = getWebSocket();
      if (socket) socket.removeEventListener("message", handleMessage);
    };
  }, []);

  const features = [
    { name: "Dashboard", path: "/assignment/testing" },
    { name: "Course Management", path: "/course-management" },
    { name: "User Management", path: "/user-management" },
    { name: "Video Library", path: "/video-library" },
    { name: "Event Manager", path: "/event-manager" },
    { name: "Chat", path: "/chats/chat" },
  ];

  const handleAssignmentClick = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) return;

    const { has_courses: hasCourses, has_assignments: hasAssignments } =
      await getTrainerCourseAssignmentStatus(token);

    sessionStorage.setItem("has_courses", String(hasCourses));
    sessionStorage.setItem("has_assignments", String(hasAssignments));

    if (!hasCourses) {
      router.push("/assignment/trainer/no-course");
    } else if (hasCourses && !hasAssignments) {
      router.push("/assignment/trainer/no-assignment");
    } else {
      router.push("/assignment/trainer/assignment-overview");
    }
  };

  return (
    <div className={styles.sidenav1}>
      {features.map(({ name, path }) => {
        const isActive = router.pathname === path;
        const isChat = name === "Chat";

        return (
          <Link href={path} key={name} passHref legacyBehavior>
            <div className={isActive ? styles.sidenav3 : styles.sidenav2}>
              <a className={styles.sidenav4}>
                {name}
                {isChat && unreadCount > 0 && (
                  <span className={styles.chatBadge}>
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </a>
            </div>
          </Link>
        );
      })}

      <div
        role="button"
        tabIndex={0}
        onClick={handleAssignmentClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            handleAssignmentClick();
          }
        }}
        className={
          router.pathname.startsWith("/assignment/trainer/create-assignment") ||
          router.pathname.startsWith(
            "/assignment/trainer/assignment-overview"
          ) ||
          router.pathname.startsWith("/assignment/trainer")
            ? styles.sidenav3
            : styles.sidenav2
        }
        style={{ cursor: "pointer" }}
      >
        <span className={styles.sidenav4}>Assignments</span>
      </div>
    </div>
  );
}
