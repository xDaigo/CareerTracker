import type {
  Application,
  ApplicationPayload,
} from "../types/application";

const API_URL = "http://localhost:8000";

export async function getApplications(): Promise<Application[]> {
  const response = await fetch(`${API_URL}/applications`);

  if (!response.ok) {
    throw new Error("Failed to fetch applications");
  }

  return response.json();
}

export async function createApplication(
  data: ApplicationPayload
): Promise<Application> {
  const response = await fetch(`${API_URL}/applications`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Failed to create application (${response.status})`);
  }

  return response.json();
}

export async function updateApplication(
  id: number,
  data: ApplicationPayload
): Promise<Application> {
  const response = await fetch(
    `${API_URL}/applications/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to update application (${response.status})`);
  }

  return response.json();
}

export async function deleteApplication(
  id: number
): Promise<void> {
  const response = await fetch(
    `${API_URL}/applications/${id}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to delete application (${response.status})`);
  }
}