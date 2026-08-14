export type CrestEventProps = {
  id: any;
  mode: any;
  description?: string;
  name: string;
  hostName: string;
  token: string;
  eventDate: any;
  saved: boolean;
  reserved: boolean;
  meetingLink: string;
  thumbnailLink?: string;
  videoLink: string;
  userEmail: string;
  userToken: string;
  searchActivated: (arg: boolean) => void;
};
