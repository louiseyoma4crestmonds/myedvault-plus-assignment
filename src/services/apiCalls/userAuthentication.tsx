import axios from "axios";
import { endpointUrl } from "../connection";

export async function userLogin(email: string, password: string) {
  const data2 = {
    email,
    password,
  };
  const { data } = await axios.post(`${endpointUrl}/user-account/login`, data2);
  return data;
}

export async function getTotalScore(userEmail: string, userToken: string) {
  const { data } = await axios.get(`${endpointUrl}/${userEmail}/total_score`, {
    headers: {
      Authorization: `Token ${userToken}`,
    },
  });

  const data2 = await data.data.total_score;
  return data2;
}

export async function getLearningObjectives(
  email: string,
  token: string,
  learningJourney: string,
  objective_class = "Regular"
) {
  const response = await axios.get(
    `${endpointUrl}/learning_objectives/${email}/${learningJourney}/${objective_class}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  // console.log("response", response);
  return response;
}

export async function getChildObjectives(
  token: string,
  email: string,
  objectiveId: any
) {
  // console.log("today", email, objectiveId);
  const response = await axios.get(
    `${endpointUrl}/get-users-modules/${email}/${objectiveId}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  // console.log("response for child obj", response.data);
  return response;
}

export async function getUserCurrentObjective(
  token: string,
  userEmail: string
) {
  const response = await axios.get(
    `${endpointUrl}/learning_progress/${userEmail}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  // console.log("current obj response", response);
  return response;
}

export async function getUserQuizInfor(
  token: string,
  objectiveType: string,
  ObjectiveId: number
) {
  const response = await axios.get(
    `${endpointUrl}/quiz/${objectiveType}/${ObjectiveId}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  //  console.log("current obj response infor", response);
  return response;
}

export async function getTrackingId() {
  const { data } = await axios.get(`${endpointUrl}/analytic-tag/GOOGLE`);
  // console.log("analytic", data)
  return data.data.tag;
}

function jwtDecode(token: any): any {
  throw new Error("Function not implemented.", token);
}

export const isTokenExpired = (token: any) => {
  if (!token) {
    return true; // No token means it's effectively expired or invalid
  }
  try {
    const decodedToken: any = jwtDecode(token);
    const currentTime = Date.now() / 1000; // Convert to seconds
    return decodedToken.exp < currentTime;
  } catch (error) {
    console.error("Error decoding token:", error);
    return true; // Treat decoding errors as expired/invalid
  }
};
