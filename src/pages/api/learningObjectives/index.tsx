import axios from "axios";
import { appURL } from "../../../services/connection";

export async function getLearningContent(token: string, id: number) {
  const response = await axios.get(`${appURL}/learning_content/${id}`, {
    headers: {
      Authorization: `Token ${token}`,
    },
  });
  return response;
}

export async function getModuleContent(token: string, moduleId: number) {
  const response = await axios.get(`${appURL}/module/content/${moduleId}`, {
    headers: {
      Authorization: `Token ${token}`,
    },
  });
  return response;
}
