import axios from "axios";
import { endpointUrl } from "src/services/connection";

export async function getEvents(mode: any, token: string) {
  const response = await axios
    .get(`${endpointUrl}/event/mode/${mode}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch(() => {});

  return response;
}

export async function getUpcomingEvents(token: string) {
  const response = await axios
    .get(`${endpointUrl}/event/upcoming`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err);

  return response;
}

export async function getPopularEvents(token: string, sortValue: string) {
  const response = await axios
    .get(`${endpointUrl}/event/popular/${sortValue}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err);

  return response;
}

export async function getSavedEvents(token: string) {
  const response = await axios
    .get(`${endpointUrl}/event/saved`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err);

  return response;
}

export async function saveEvent(eventId: any, token: string) {
  const data = {
    event_id: eventId,
  };
  const response = await axios
    .post(`${endpointUrl}/event/user/save`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function unSaveEvent(eventId: any, token: string) {
  const data = {
    event_id: eventId,
  };
  const response = await axios
    .post(`${endpointUrl}/event/user/unsave`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getEventDetails(eventId: any, token: string) {
  const response = await axios
    .get(`${endpointUrl}/event/details/${eventId}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function makeReservation(eventId: any, token: string) {
  const data = {
    event_id: eventId,
  };
  const response = await axios
    .post(`${endpointUrl}/event/reservation`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getCountries() {
  const response = await axios
    .get(`${endpointUrl}/global-methods/country-data`)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}
