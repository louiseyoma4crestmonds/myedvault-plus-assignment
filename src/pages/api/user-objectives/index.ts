import axios from "axios";
import { endpointUrl } from "src/services/connection";

export async function createNewUserCourse(
  tenant_id: number,
  course_title: string,
  token: string
) {
  const data = {
    course_title,
  };

  const response = await axios
    .post(`${endpointUrl}/user-objective/create-objective/${tenant_id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getUserNote(email: string, token: string) {
  const response = await axios
    .get(`${endpointUrl}/user-objective/notes/${email}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function getAllUserNote(token: string) {
  const response = await axios
    .get(`${endpointUrl}/user-objective/get-all-learning-notes`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}
