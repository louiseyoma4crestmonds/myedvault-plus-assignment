import { QuestionArray } from "@/admin/molecules/CourseManagerComponents/AddQuestions/AddQuestions.type";
import axios from "axios";
import { endpointUrl } from "src/services/connection";

export async function createNewCourse(
  title: string,
  tenant_id: number,
  description: string,
  token: string
) {
  const data = {
    title,
    tenant_id,
    description,
  };

  const response = await axios
    .post(
      `${endpointUrl}/course/course-manager/create-course/${tenant_id}`,
      data,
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

export async function createNewCourseForCourseLibrary(
  title: string,
  tenant_id: number,
  description: string,
  token: string,
  // content_title: string,
  content_type: string,
  content_url: string,

  file: any,
  has_file: boolean,
  email: string,
  course_group: string,
  position: number
) {
  const data = {
    title,
    tenant_id,
    description,

    content_type,
    content_url,
    file,
    has_file,
    email,
    course_group,
    position,
  };

  console.log("DATA", data);

  const response = await axios
    .post(
      `${endpointUrl}/course/course-library/create-course/${tenant_id}`,
      data,
      {
        headers: {
          Authorization: `Token ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    )
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function createTaskByCourseId(
  task_title: string,
  task_position: number,
  task_duration: string,
  has_children: boolean,
  course_id: number,
  token: string,
  tenant_id: number,
  // file: any,
  tenant_name: string,
  email: string
) {
  const data = {
    task_title,
    task_position,
    task_duration,
    has_children,
    tenant_id,
    // file,
    tenant_name,
    email,
  };

  const response = await axios
    .post(`${endpointUrl}/course/create-task/${course_id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getAvailableCourses(tenant_id: number, token: string) {
  console.log("DATA", tenant_id, "fff", token);
  const response = await axios
    .get(`${endpointUrl}/course/get-course/${tenant_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getAvailableCoursesForCourseLibrary(
  tenant_id: number,
  token: string
) {
  const response = await axios
    .get(`${endpointUrl}/course/course-library/get-course/${tenant_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getAvailableCoursesForCourseLibraryOldest(
  tenant_id: number,
  token: string
) {
  const response = await axios
    .get(
      `${endpointUrl}/course/course-library/get-course/${tenant_id}/oldest`,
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

export async function getAvailableCoursesForCourseLibraryNewest(
  tenant_id: number,
  token: string
) {
  const response = await axios
    .get(
      `${endpointUrl}/course/course-library/get-course/${tenant_id}/newest`,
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

export async function getUserCourses(email: string, token: string) {
  // console.log("email and token",email,token)
  const response = await axios
    .get(`${endpointUrl}/user-objective/get-user-courses/${email}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getCourseStatus(user_id: string, token: string) {
  const response = await axios
    .get(`${endpointUrl}/user-objective/get-user-course-status/${user_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getTaskContent(task_id: number, token: string) {
  const response = await axios
    .get(`${endpointUrl}/course/get-task-content/${task_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getModuleContent(module_id: number, token: string) {
  const response = await axios
    .get(`${endpointUrl}/course/get-module-content/${module_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getUserTaskNModule(
  course_id: number,
  user_id: string,
  token: string
) {
  //  console.log("user object details", course_id, user_id);

  const response = await axios
    .get(
      `${endpointUrl}/user-objective/get-all-task-progress/${course_id}/${user_id}`,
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

export async function getUserId(email: string, token: string) {
  const response = await axios
    .get(`${endpointUrl}/user-objective/get-user-id/${email}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getCourseDetailById(course_id: number, token: string) {
  console.log("TESTING COURSE ID", course_id);
  const response = await axios
    .get(`${endpointUrl}/course/get-course-by-id/${course_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function updateCourseDetail(
  course_id: number,
  title: string,
  description: string,
  token: string,
  course_group: string
) {
  const data = {
    title,
    description,
    course_group,
  };
  const response = await axios
    .post(`${endpointUrl}/course/update-course-details/${course_id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function updateCourseDuration(
  course_id: number,
  duration: string,
  token: string
) {
  const data = {
    duration,
  };
  const response = await axios
    .post(`${endpointUrl}/course/update-course-duration/${course_id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function deleteSelectedUserTask(
  module_id: number,
  task_id: number,
  token: string
) {
  // module id is the id of the selected module
  console.log("VVVVVVVVVVVVVVVVVVVVVVVV", module_id, "CCCCCCCC", task_id);
  const response = await axios
    .delete(
      `${endpointUrl}/course/delete-usertask-by-id/${module_id}/${task_id}`,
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

export async function deleteSelectedTask(
  task_id: number,
  course_id: number,
  token: string
) {
  const response = await axios
    .delete(`${endpointUrl}/course/delete-task-by-id/${task_id}/${course_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function deleteSelectedCourse(course_id: number, token: string) {
  const response = await axios
    .delete(`${endpointUrl}/course/delete-course-by-id/${course_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function deleteModuleQuestion(question_id: number, token: string) {
  const response = await axios
    .delete(
      `${endpointUrl}/course/delete-module-question-by-id/${question_id}`,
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

export async function UpdateCoursePositionMain(
  course_id: number,
  position: number,
  token: string
) {
  const data = {
    position,
  };
  const response = await axios
    .post(`${endpointUrl}/course/update-course-position/${course_id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function UpdateModulePositionMain(
  module_id: number,
  position: number,
  token: string
) {
  const data = {
    position,
  };
  const response = await axios
    .post(`${endpointUrl}/course/update-module-position/${module_id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function getAvailableTask(course_id: number, token: string) {
  const response = await axios
    .get(`${endpointUrl}/course/get-all-task/${course_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function getTaskByTenant(tenantId: number, token: string) {
  const response = await axios
    .get(`${endpointUrl}/course/get-task-by-tenant/${tenantId}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function getAllAppTask(token: string) {
  const response = await axios
    .get(`${endpointUrl}/course/get-all-app-task`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function getAllAppModule(token: string) {
  const response = await axios
    .get(`${endpointUrl}/course/get-all-app-module`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function updateTaskDetail(
  task_id: number,
  task_title: string,
  task_position: number,
  task_duration: string,
  token: string
) {
  const data = {
    task_title,
    task_position,
    task_duration,
  };
  const response = await axios
    .put(`${endpointUrl}/course/update-task/${task_id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getTaskDetailById(task_id: number, token: string) {
  const response = await axios
    .get(`${endpointUrl}/course/get-task-by-id/${task_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function getModuleQuizQuestions(token: string) {
  const response = await axios
    .get(`${endpointUrl}/course/get-module-quiz-question`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function getModuleQuizQuestionsById(
  quiz_id: number,
  token: string
) {
  const response = await axios
    .get(`${endpointUrl}/course/get-module-quiz-question/${quiz_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}
export async function getQuizQuestionsById(quiz_id: number, token: string) {
  const response = await axios
    .get(`${endpointUrl}/course/get-task-question/${quiz_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function addNewTaskonlyQuestion(
  token: string,
  quiz_id: number,
  allQuestions: any
) {
  const data = {
    question: allQuestions.question,
    option_is_boolean: allQuestions.option_is_boolean,
    option_1: allQuestions.option_1,
    option_2: allQuestions.option_2,
    option_3: allQuestions.option_3,
    option_4: allQuestions.option_4,
    correct_option: allQuestions.correct_option,
  };

  console.log("QUIZ QUESTIONSSSS", quiz_id, "----", data);

  const response = await axios
    .post(`${endpointUrl}/course/add-question/${quiz_id}`, data, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function addNewModuleQuestions(
  token: string,
  quiz_id: number,
  allQuestions: any
) {
  const data = {
    question: allQuestions.question,
    option_is_boolean: allQuestions.option_is_boolean,
    option_1: allQuestions.option_1,
    option_2: allQuestions.option_2,
    option_3: allQuestions.option_3,
    option_4: allQuestions.option_4,
    correct_option: allQuestions.correct_option,
  };

  //  console.log("checking quiz id",data)
  const response = await axios
    .post(`${endpointUrl}/course/add-module-question/${quiz_id}`, data, {
      headers: { Authorization: `Token ${token}` },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}
/* eslint-disable */
export async function convertPdf(token: string, file: any) {
  const data = {
    file,
  };

  const response = await axios
    .post(`${endpointUrl}/course/course-manager/convert-pdf/`, data, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "multipart/form-data",
      },
    })
    .then((htmlFile) => {
      return htmlFile;
    })
    .catch((err) => err.message);
  return response;
}
/* eslint-enable */
export async function addNewTask(
  token: string,
  course_id: number,
  task_title: string,
  task_position: number,
  task_duration: string,
  has_children: boolean,
  content_url: string,
  content_type: string | undefined,
  has_quiz: boolean,
  quiz_duration: string,
  quiz_passmark: string,
  allQuestions: QuestionArray[],
  tenant_id: number,
  // file: any,
  tenant_name: string,
  email: string,
  has_file: boolean,
  file_size: string,
  file_name: string
) {
  const data = {
    task_title,
    task_position,
    task_duration,
    has_children,
    content_url,
    content_type,
    has_quiz,
    quiz_duration,
    quiz_passmark,
    allQuestions,
    tenant_id,
    tenant_name,
    email,
    has_file,
    file_size,
    file_name,
  };

  console.log("quiz data file ........", data);

  const response = await axios
    .post(`${endpointUrl}/course/create-content-and-quiz/${course_id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => {
      console.log("questions sent...getting qustion id..", res);

      if (has_quiz) {
        let objectiveId = 0;
        if (has_children) {
          objectiveId = res.data.quiz.id;
        } else {
          objectiveId = res.data.data.id;
        }

        console.log("MODULE HAS QUIZ...", res.data);
        let result = [];

        if (has_children) {
          allQuestions.map((questionSet) =>
            addNewModuleQuestions(token, objectiveId, questionSet)
          );
          result = [res];
        } else {
          console.log("NO CHILDREN", allQuestions);
          const journeyQuestion = allQuestions.map((questionSet) =>
            addNewTaskonlyQuestion(token, objectiveId, questionSet)
          );
          result = [res, journeyQuestion];
        }

        return {
          result,
        };
      }

      return [res];
    })
    .catch((err) => err.message);
  return response;
}

export async function addNewModuleAndQuestions(
  token: string,
  task_id: number,
  course_id: number,
  module_title: string,
  module_position: number,
  module_duration: string,
  has_children: boolean,
  content_url: string,
  content_type: string,
  has_quiz: boolean,
  quiz_title: string,
  quiz_duration: string,
  quiz_passmark: string,
  allQuestions: QuestionArray[],
  tenant_id: number,
  // file: any,
  tenant_name: string,
  email: string,
  file_size: string,
  file_name: string
  // module_id: number
) {
  const data = {
    module_title,
    course_id,
    module_position,
    module_duration,
    has_children,
    content_url,
    content_type,
    has_quiz,
    quiz_title,
    quiz_duration,
    quiz_passmark,
    allQuestions,
    tenant_id,
    // file,
    tenant_name,
    email,
    file_size,
    file_name,
    // module_id,
  };
  console.log("000000000", data, "0000000", task_id);
  const response = await axios
    .post(`${endpointUrl}/course/create-module-and-content/${task_id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => {
      console.log("questions sent...getting qustion id..", res);

      if (has_quiz) {
        const objectiveId = res.data.quiz.id;

        allQuestions.map((questionSet) =>
          addNewModuleQuestions(token, objectiveId, questionSet)
        );
        return [res];
      }

      return [res];
    })
    .catch((err) => err.message);
  return response;
}

export async function updateContentAndQuiz(
  task_id: number,
  title: string,
  content_url: string,
  content_type: string | undefined,
  content_size: number | undefined,
  content_duration: string,
  duration: string,
  pass_mark: string,
  token: string,
  quizAdded: boolean,
  // file: any,
  has_file: boolean,
  tenant_name: string,
  tenant_id: number,
  email: string,
  content_name: string
) {
  const data = {
    title,
    content_url,
    content_type,
    content_size,
    content_duration,
    duration,
    pass_mark,
    quizAdded,
    // file,
    has_file,
    tenant_name,
    tenant_id,
    email,
    content_name,
  };
  console.log("UPDATE TESTING...", data, "task id", task_id);

  const response = await axios
    .post(`${endpointUrl}/course/update-content-quiz/${task_id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function updateQuizQuestions(
  question: any,
  token: string,
  quiz_id: number,
  task_id: number
) {
  const data = {
    question: question.question,
    option_is_boolean: question.option_is_boolean,
    option_1: question.option_1,
    option_2: question.option_2,
    option_3: question.option_3,
    option_4: question.option_4,
    correct_option: question.correct_option,
    quiz_id,
    task_id,
  };

  // console.log("testing question data.......", data);

  const response = await axios
    .post(`${endpointUrl}/course/update-quiz-question/${question.id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function updateModuleQuizQuestionAddmore(
  question: any,
  token: string,
  module_id: number,
  task_id: number
) {
  const data = {
    question: question.question,
    option_is_boolean: question.option_is_boolean,
    option_1: question.option_1,
    option_2: question.option_2,
    option_3: question.option_3,
    option_4: question.option_4,
    correct_option: question.correct_option,
    module_id,
    task_id,
  };

  // console.log("testing question data.......", data);

  const response = await axios
    .post(
      `${endpointUrl}/course/update-modulequiz-question-batch/${question.id}`,
      data,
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

export async function createModuleQuiz(
  module_id: number,
  title: string,
  duration: string,
  pass_mark: string,
  token: string
) {
  const data = {
    title,
    duration,
    pass_mark,
  };

  // console.log("testing module quiz.......", module_id)

  const response = await axios
    .post(`${endpointUrl}/course/create-module-quiz/${module_id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function updateModuleQuizQuestions(question: any, token: string) {
  const data = {
    question: question.question,
    option_is_boolean: question.option_is_boolean,
    option_1: question.option1,
    option_2: question.option2,
    option_3: question.option3,
    option_4: question.option4,
    correct_option: question.correct_option,
  };
  //  console.log("data....", data);
  const response = await axios
    .post(`${endpointUrl}/course/update-module-question/${question.id}`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function UpdateModuleQuizQuestionBatch(
  token: string,
  allQuestions: QuestionArray[],
  module_id: number,
  task_id: number
) {
  return allQuestions.map((questionSet) =>
    updateModuleQuizQuestionAddmore(questionSet, token, module_id, task_id)
  );
}

export async function UpdateQuizQuestionMain(
  token: string,
  allQuestions: QuestionArray[],
  quiz_id: number,
  task_id: number
) {
  return allQuestions.map((questionSet) =>
    updateQuizQuestions(questionSet, token, quiz_id, task_id)
  );
}

export async function updateModuleContentAndQuiz(
  module_id: number,
  quiz_id: number,
  content_id: number,

  module_title: string,
  module_position: number,
  module_duration: string,

  quiz_title: string,
  quiz_duration: string,
  quiz_pass_mark: string,

  content_title: string | undefined,
  content_type: string | undefined,
  content_url: string | undefined,

  has_quiz: boolean,
  token: string,
  file: any,
  has_file: boolean,
  tenant_name: string,
  tenant_id: number,
  email: string
) {
  const data = {
    module_id,
    quiz_id,
    content_id,

    module_title,
    module_position,
    module_duration,

    quiz_title,
    quiz_duration,
    quiz_pass_mark,

    content_title,
    content_type,
    content_url,
    has_quiz,
    file,
    has_file,
    tenant_name,
    tenant_id,
    email,
  };

  const response = await axios
    .post(
      `${endpointUrl}/course/update-module-quiz-content/${module_id}`,
      data,
      {
        headers: {
          Authorization: `Token ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    )
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getQuizQuestions(quizId: number, token: string) {
  const response = await axios.get(
    `${endpointUrl}/course/get-task-question/${quizId}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  return response;
}

export async function getQuizDetails(
  task_id: number,
  email: string,
  token: string
) {
  const response = await axios.get(
    `${endpointUrl}/user-objective/get-quiz-details/${email}/${task_id}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  return response;
}

export async function getCourseById4CourseLibrary(
  token: string,
  course_id: number
) {
  const response = await axios.get(
    `${endpointUrl}/user-objective/course-library/get-user-course-by-id/${course_id}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  return response;
}

export async function getUserCoursesByGroup(token: string) {
  const response = await axios.get(
    `${endpointUrl}/user-objective/get-user-courses`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  return response;
}

export async function getModuleDetails(
  module_id: number,
  task_id: number,
  email: string,
  token: string
) {
  const response = await axios.get(
    `${endpointUrl}/user-objective/get-module-details/${email}/${module_id}/${task_id}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  return response;
}

export async function updateUserCourseStatus(
  course_id: number,
  user_id: number,
  progress_status: string,
  token: string
) {
  const data = {
    progress_status,
  };

  const response = await axios
    .post(
      `${endpointUrl}/user-objective/update-user-course-status/${course_id}/${user_id}`,
      data,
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

export async function updateUserCourseStatus4Library(
  course_id: number,
  progress_status: string,
  token: string
) {
  const data = {
    progress_status,
  };

  const response = await axios
    .post(
      `${endpointUrl}/user-objective/course-library/update-user-course-status/${course_id}`,
      data,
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

export async function updateUserTaskStatus(
  course_id: number,
  user_id: number,
  task_id: number,
  progress_status: string,
  token: string
) {
  const data = {
    course_id,
    task_id,
    progress_status,
  };

  const response = await axios
    .post(
      `${endpointUrl}/user-objective/update-user-task-status/${user_id}`,
      data,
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

export async function updateUserModuleStatus(
  course_id: number,
  user_id: number,
  task_id: number,
  module_id: number,
  progress_status: string,
  token: string
) {
  const data = {
    course_id,
    task_id,
    module_id,
    progress_status,
  };
  const response = await axios
    .post(
      `${endpointUrl}/user-objective/update-user-module-status/${user_id}`,
      data,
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

export async function updateUserTaskScore(
  course_id: number,
  task_id: number,
  user_id: number,
  progress_status: string,
  score: number,
  attempts: number,
  right_quiz_answers: number,
  wrong_quiz_answers: number,
  token: string
) {
  const data = {
    course_id,
    task_id,
    progress_status,
    score,
    attempts,
    right_quiz_answers,
    wrong_quiz_answers,
  };

  // console.log("testing data>>>>>>>>>>>", data);
  const response = await axios
    .post(
      `${endpointUrl}/user-objective/update-user-task-score/${user_id}`,
      data,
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

export async function updateUserNextCourse(
  course_id: number,
  user_course_id: number,
  progress_status: string,
  token: string
) {
  const data = {
    course_id,
    progress_status,
    user_course_id,
  };
  localStorage.setItem("courseId", `${user_course_id}`);
  console.log(
    "testing data",
    data,
    "course id",
    course_id,
    "user new id",
    user_course_id
  );
  const response = await axios
    .post(
      `${endpointUrl}/user-objective/update-next-course/${course_id}`,
      data,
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

export async function updateUserCurrentCourse(
  // course_id: number,
  user_course_id: number,
  progress_status: string,
  token: string
) {
  const data = {
    progress_status,
    user_course_id,
  };
  // console.log("testing current ....data", data, "course id", user_course_id);
  const response = await axios
    .post(
      `${endpointUrl}/user-objective/update-current-course/${user_course_id}`,
      data,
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

export async function updateUserModuleScore(
  course_id: number,
  module_id: number,
  task_id: number,
  user_id: number,
  progress_status: string,
  score: number,
  attempts: number,
  right_quiz_answers: number,
  wrong_quiz_answers: number,
  token: string
) {
  const data = {
    course_id,
    module_id,
    task_id,
    progress_status,
    score,
    attempts,
    right_quiz_answers,
    wrong_quiz_answers,
  };
  //  console.log("testing data", data);
  const response = await axios
    .post(
      `${endpointUrl}/user-objective/update-user-module-score/${user_id}`,
      data,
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

export async function updateUserModuleScore4Library(
  module_id: number,
  progress_status: string,
  score: number,
  attempts: number,
  right_quiz_answers: number,
  wrong_quiz_answers: number,
  token: string
) {
  const data = {
    progress_status,
    score,
    attempts,
    right_quiz_answers,
    wrong_quiz_answers,
  };
  //  console.log("testing data", data);
  const response = await axios
    .post(
      `${endpointUrl}/user-objective/course-library/update-user-module-score/${module_id}`,
      data,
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

export async function updateUserTaskScore4Library(
  task_id: number,
  progress_status: string,
  score: number,
  attempts: number,
  right_quiz_answers: number,
  wrong_quiz_answers: number,
  token: string
) {
  const data = {
    progress_status,
    score,
    attempts,
    right_quiz_answers,
    wrong_quiz_answers,
  };

  // console.log("testing data>>>>>>>>>>>", data);
  const response = await axios
    .post(
      `${endpointUrl}/user-objective/course-library/update-user-task-score/${task_id}`,
      data,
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

export async function getUserScore(user_id: number, token: string) {
  const response = await axios
    .get(`${endpointUrl}/user-objective/get-user-score/${user_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getUserCourseTimeSpent(course_id: number, token: string) {
  const response = await axios
    .get(
      `${endpointUrl}/course/course-library/get-course-time-spent/${course_id}`,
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

export async function getUserCourseScore(course_id: number, token: string) {
  const response = await axios
    .get(`${endpointUrl}/user-objective/get-user-coursescore/${course_id}`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function publishCourse(
  course_id: number,
  group: string,
  course_duration: string,
  token: string
) {
  const data = {
    course_id,
    course_duration,
    group,
  };

  const response = await axios
    .post(`${endpointUrl}/course/publish-course`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function updateUserCourseStatusByCourseId(
  course_id: number,
  progress_status: string,
  token: string
) {
  const data = {
    progress_status,
  };

  const response = await axios
    .post(
      `${endpointUrl}/course/course-library/update-course-status/${course_id}`,
      data,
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

export async function updateUserCourseStartTimeByCourseId(
  course_id: number,
  token: string
) {
  const data = {
    progress: "",
  };
  const response = await axios
    .post(
      `${endpointUrl}/course/course-library/update-course-start-time/${course_id}`,
      data,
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

export async function updateUserCourseEndTimeByCourseId(
  course_id: number,
  token: string
) {
  const data = {
    progress: "",
  };
  const response = await axios
    .post(
      `${endpointUrl}/course/course-library/update-course-end-time/${course_id}`,
      data,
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

export async function updateTaskStatus4CourseLibrary(
  task_id: number,
  progress_status: string,
  token: string
) {
  const data = {
    task_id,
    progress_status,
  };
  const response = await axios
    .post(
      `${endpointUrl}/user-objective/course-library/update-task-status`,
      data,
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

export async function updateModuleStatus4CourseLibrary(
  module_id: number,
  course_id: number,
  progress_status: string,
  token: string
) {
  const data = {
    module_id,
    course_id,
    progress_status,
  };
  const response = await axios
    .post(
      `${endpointUrl}/user-objective/course-library/update-module-status`,
      data,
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

export async function getModuleQuizDetail4Courselibrary(
  token: string,
  module_id: number
) {
  const response = await axios.get(
    `${endpointUrl}/user-objective/coure-library/get-module-quiz-details/${module_id}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  return response;
}

export async function getTaskQuizDetail4Courselibrary(
  token: string,
  task_id: number
) {
  const response = await axios.get(
    `${endpointUrl}/user-objective/coure-library/get-task-quiz-details/${task_id}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  return response;
}

export async function createNewNote(
  task_id: number,
  note_title: string,
  note_body: string,
  token: string
) {
  const data = {
    task_id,
    note_title,
    note_body,
  };

  console.log("NOTE DATA", data);
  const response = await axios
    .post(`${endpointUrl}/user-objective/course-library/add-note`, data, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

// export async function deleteModuleNote(id: number, token: string) {
//   const response = await axios
//     .post(`${endpointUrl}/user-objective/note/${id}/delete`, {
//       headers: {
//         Authorization: `Token ${token}`,
//       },
//     })
//     .then((res) => res)
//     .catch((err) => err.message);
//   return response;
// }

export async function deleteModuleNote(id: number, token: string) {
  const response = await axios
    .delete(`${endpointUrl}/user-objective/note/${id}/delete`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
    .then((res) => res)
    .catch((err) => err.message);

  return response;
}

export async function editModuleNote(
  note_body: string,
  note_title: string,
  note_id: number,
  token: string
) {
  const data = {
    note_title,
    note_body,
  };

  const response = await axios
    .post(
      `${endpointUrl}/user-objective/course-library/note/${note_id}/edit`,
      data,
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

export async function readFileFromUrl(url: string, token: string) {
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "text/html",
      Authorization: `Token ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  const text = await response.text();
  // console.log(text);
  return text;
}

export function formatDate(date: string | number | Date) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
