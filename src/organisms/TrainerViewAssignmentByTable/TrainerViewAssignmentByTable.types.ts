export interface Assignment {
  id: number;
  title: string;
  course?: {
    title: string;
  };
  deadline_date?: string;
  status?: {
    name: string;
  };
  // Add other fields as needed
}
