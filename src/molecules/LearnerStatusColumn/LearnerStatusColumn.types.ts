import { Status } from "@/atoms/StatusItem/StatusItem";

export interface Assignment {
  id: number;
  submission_status_name: Status;
}

export interface LearnerStatusColumnProps {
  assignments?: Assignment[];
  status?: Status;
  count?: number;
}
