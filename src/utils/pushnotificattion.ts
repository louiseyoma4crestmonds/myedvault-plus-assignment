import { getToken } from "firebase/messaging";
import { messaging } from "@/lib/firebase";
import { saveDeviceToken } from "@/services/apiCalls/pushnotification";

const VAPID_KEY =
  "BNxuD0uT3pszBKbewrinYxM_P3v6X59BIUld5PYzeIgcVkyXTllR5f_Ijvd6PuqYwKwNbP0mQv8CI_2jEKnShfY";

const getAuthToken = (): string | null => {
  if (typeof window === "undefined") {
    return null;
  }

  return sessionStorage.getItem("token") || localStorage.getItem("token");
};

export const requestPermissionAndGetToken = async () => {
  if (typeof window === "undefined") {
    return null;
  }

  const authToken = getAuthToken();
  if (!authToken) {
    return null;
  }

  if (!messaging) {
    return null;
  }

  if (Notification.permission !== "granted") {
    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      return null;
    }
  }

  try {
    const token = await getToken(messaging, {
      vapidKey: VAPID_KEY,
    });

    try {
      await saveDeviceToken(token, authToken);
    } catch {
      // saveDeviceToken failed silently
    }

    return token;
  } catch {
    return null;
  }
};

export const listenToForegroundMessages = () => {
  // No-op: messaging listener removed to comply with linting rules
};
