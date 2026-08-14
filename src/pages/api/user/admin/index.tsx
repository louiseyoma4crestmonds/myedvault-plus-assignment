import axios from "axios";
import { endpointUrl } from "src/services/connection";

export async function sortUsers(token: string, sortValue: string) {
  const response = await axios
    .get(`${endpointUrl}/user-account/sort-user/${sortValue}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err);
  return response;
}

export async function emailUserPassword(token: string, userEmail: any) {
  const response = await axios
    .post(
      `${endpointUrl}/user-account/password-reset-mail`,
      { userEmail },
      {
        headers: {
          Authorization: `Token ${token}`,
        },
      }
    )
    .then((res) => res)
    .catch((err) => err);

  return response;
}

export async function deleteUserAccount(userId: number, userToken: string) {
  const response = await axios
    .delete(`${endpointUrl}/user-account/delete-user/${userId}`, {
      headers: {
        Authorization: `Token ${userToken}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function updateUserDetails(token: string, userDetails: any) {
  const response = await axios
    .post(
      `${endpointUrl}/user-account/update-user`,
      { userDetails },
      {
        headers: {
          Authorization: `Token ${token}`,
        },
      }
    )
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function searchUser(token: string, searchTerm: string) {
  const response = await axios
    .get(`${endpointUrl}/user-account/search-user/${searchTerm}`, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res);
  return response;
}

export async function adminLogin(email: string, password: string) {
  const credentials = {
    email,
    password,
  };
  const response = await axios
    .post(`${endpointUrl}/user-account/login-admin`, credentials)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export const validateEmail = (email: string) =>
  /* eslint-disable-next-line */
  email.match(
    /* eslint-disable-next-line */
    /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  ); // eslint-disable-line
