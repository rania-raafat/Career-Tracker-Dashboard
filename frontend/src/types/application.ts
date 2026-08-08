export type ApplicationStatus =
  | "Applied"
  | "Interview"
  | "Accepted"
  | "Rejected";

export interface Application {
  id: string;
  company: string;
  position: string;
  location: string;
  status: ApplicationStatus;
  applicationDate: string;
  notes?: string;
}