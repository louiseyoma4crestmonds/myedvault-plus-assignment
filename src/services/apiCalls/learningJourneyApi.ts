import axios from "axios";
import { endpointUrl } from "../connection";

export async function getLearningObjectives(
  email: string,
  token: string,
  learningJourney: string,
  objectiveClass: string
) {
  const response = await axios.get(
    `${endpointUrl}/learning_objectives/${email}/${learningJourney}/${objectiveClass}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  return response;
}

export async function getLearningObjectiveQuizInfo(
  objective_id: any,
  objective_type: string,
  token: string
) {
  const response = await axios.get(
    `${endpointUrl}/quiz/${objective_type}/${objective_id}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  return response;
}

export async function getUsersLearningObjectives(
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
  return response;
}
