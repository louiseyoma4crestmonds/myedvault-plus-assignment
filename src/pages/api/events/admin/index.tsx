import axios from "axios";
import { endpointUrl } from "src/services/connection";

export async function getAllTenantEvents(token: string) {
  const response = await axios
    .get(`${endpointUrl}/event/tenant-events/all`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);
  return response;
}

export async function getAllTenantsHost(
  token: string,
  withDefaultHost: string
) {
  const response = await axios
    .get(`${endpointUrl}/event/tenant-hosts/all/${withDefaultHost}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);
  return response;
}

export async function getAllTenantsEventRegistrations(
  token: string,
  event_id: any
) {
  const response = await axios
    .get(`${endpointUrl}/event/registrations/${event_id}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);

  return response;
}

export async function getEventHost(token: string, id: any) {
  const response = await axios
    .get(`${endpointUrl}/event/host/${id}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);

  return response;
}

export async function getEvent(token: string, id: any) {
  const response = await axios
    .get(`${endpointUrl}/event/event-details/${id}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);

  return response;
}

export async function createHost(token: string, hostInformation: any) {
  const response = await axios
    .post(`${endpointUrl}/event/event-host/create`, hostInformation, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res);

  return response;
}

export async function updateHost(token: string, hostInformation: any) {
  const response = await axios
    .post(`${endpointUrl}/event/event-host/update`, hostInformation, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res);

  return response;
}

export async function createEvent(token: string, eventInformation: any) {
  const response = await axios
    .post(`${endpointUrl}/event/create-event`, eventInformation, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res);

  return response;
}

export async function updateEvent(token: string, eventInformation: any) {
  const response = await axios
    .post(`${endpointUrl}/event/update-event`, eventInformation, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res);

  return response;
}

export async function deleteEvent(token: string, eventToDelete: any) {
  const data = {
    eventToDelete,
  };
  const response = await axios
    .post(`${endpointUrl}/event/delete-event`, data, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "application/json",
      },
    })
    .then((res) => res);

  return response;
}

export async function deleteHost(token: string, hostToDelete: string) {
  const data = {
    hostToDelete,
  };
  const response = await axios
    .post(`${endpointUrl}/event/delete-host`, data, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "application/json",
      },
    })
    .then((res) => res);

  return response;
}

export async function deleteHostImage(
  token: string,
  hostPhotoToDelete: string
) {
  const data = {
    hostPhotoToDelete,
  };
  const response = await axios
    .post(`${endpointUrl}/event/delete-host-photo`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res);

  return response;
}

export async function deleteEventVideo(token: string, eventVideoToDelete: any) {
  const data = {
    eventVideoToDelete,
  };
  const response = await axios
    .post(`${endpointUrl}/event/delete-event-video-recording`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res);

  return response;
}

export async function getEventAnalitics(token: string, id: any) {
  const response = await axios
    .get(`${endpointUrl}/event/event-analytics/${id}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);

  return response;
}

export async function searchTenantsHost(token: string, searchTerm: string) {
  const response = await axios
    .get(`${endpointUrl}/event/search/host/${searchTerm}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);
  return response;
}

export async function searchTenantsEvent(token: string, searchTerm: string) {
  const response = await axios
    .get(`${endpointUrl}/event/search/event/${searchTerm}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);
  return response;
}

export async function searchTenantsUsers(token: string, searchTerm: string) {
  const response = await axios
    .get(`${endpointUrl}/event/search/user/${searchTerm}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);
  return response;
}

export async function searchTenantsEventRegistrants(
  token: string,
  eventId: any,
  searchTerm: string
) {
  const response = await axios
    .get(`${endpointUrl}/event/search/registrant/${eventId}/${searchTerm}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);
  return response;
}
