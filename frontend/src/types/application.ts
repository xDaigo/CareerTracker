export type ApplicationStatus =
  | "saved"
  | "applied"
  | "interview"
  | "offer"
  | "rejected"
  | "withdrawn";

export interface Application {
  id: number;
  company_name: string;
  job_title: string;
  location: string | null;
  salary_min: number | null;
  salary_max: number | null;
  japanese_level: string | null;
  status: ApplicationStatus;
  job_url: string | null;
  notes: string | null;
  applied_at: string | null;
  created_at: string;
  
}

export type ApplicationPayload = Omit<
  Application,
  "id" | "created_at"
>;