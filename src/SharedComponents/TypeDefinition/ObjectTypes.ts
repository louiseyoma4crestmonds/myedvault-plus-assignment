export type LoginProps = {
  userData: any;
  errors: string;
};

export interface SubNavItemInterface {
  title: string;
  url: string;
}

export interface IEventHost {
  id: number;
  name: string;
  decor: string;
  photo: string;
  bio: string;
  tenant: {
    id: any;
    account_id: string;
  };
}

export interface IEvent {
  id: number;
  name: string;
  mode: string;
  host: { name: string; decor: string; photo: string; bio: string };
  event_date: any;
  creation_date: any;
  description: string;
}

export interface IUserEvent {
  id: number;
  event: {
    id: any;
    name: string;
    mode: string;
    host: { name: string; decor: string; photo: string; bio: string };
    event_date: any;
    creation_date: any;
    description: string;
    meeting_link: string;
    video_link: string;
  };
  reserved: boolean;
  saved: boolean;
}

export type UserLoginDetailType = {
  token: string;
  user: {
    email: string;
    first_name: string;
    last_name: string;
    middle_name: string;
    is_first_time: boolean;
    is_root_account: boolean;
    is_staff: boolean;
    is_superuser: boolean;
    is_tenant_admin: boolean;
    mobile_number: string;
    tenant: string;
    tenant_id: number;
  };
};

export type CourseObjectType = {
  title: string;
  description: string;
  tenent_id: string;
  date_added: string;
  id: number;
};

export type QuestionArray = {
  id: number;
  question: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  option_is_boolean: boolean;
  correct_option: string;
};

export type ModuleObjectType = {
  groupId: number;
  moduleDetails: {
    title: string;
    position: number;
    duration: string;
    url: string;
    content_type: string;
  };
  hasQuiz: {
    state: boolean;
  };
  quizDetail: {
    quizDuration: string;
    quizPassMark: string;
  };
  quizQuestion: QuestionArray[];
};

export type TaskViewAndUpdateProps = [
  {
    taskWithModule: boolean;
    task_details: [
      {
        task: {
          id: number;
          title: string;
          position: number;
          duration: string;
          has_children: boolean;
          date_added: string;
          course_detail: number;
        };
        module_detail: [
          {
            id: 15;
            title: string;
            position: number;
            duration: string;
            task: number;
          },
          {
            id: number;
            title: string;
            position: number;
            duration: string;
            task: number;
          },
          {
            id: number;
            title: string;
            position: number;
            duration: string;
            task: number;
          }
        ];
        module_content: [
          {
            id: number;
            title: string;
            content_url: string;
            content_type: string;
            module: number;
          }
        ];
        module_quiz: [
          {
            id: number;
            quiz_title: string;
            duration: string;
            pass_mark: string;
            module: number;
          }
        ];
      }
    ];
  }
];

export type CourseBackgroundProps = {
  UserData: any;
  isMobile: boolean;
};
