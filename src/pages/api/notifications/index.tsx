import axios from "axios";
import { endpointUrl } from "src/services/connection";

export async function fetchNotifications(email: string) {
  const response = await axios
    .get(`${endpointUrl}/video-library/get-notifications/${email}`)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function updateNotification(
  notification_id: number,
  read: boolean
) {
  const data = { notification_id, read };
  const response = await axios
    .post(`${endpointUrl}/video-library/update-video/notification`, data)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function markNotificationAsOld(
  notification_id: number,
  isNew: boolean
) {
  const data = { notification_id, isNew };
  const response = await axios
    .post(`${endpointUrl}/video-library/update-video/notification`, data)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function clearNotifications(email: string) {
  const data = { email };
  const response = await axios
    .post(`${endpointUrl}/video-library/user/notification/delete/all`, data)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}
