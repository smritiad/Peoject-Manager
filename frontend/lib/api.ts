const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface User {
  id: number;
  email: string;
}

export interface Project {
  id: number;
  name: string;
  owner_id: number;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: "todo" | "in_progress" | "done";
  due_date: string | null;
  assigned_user_id: number | null;
  project_id: number;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(error.detail || "Request failed");
  }

  if (res.status === 204) {
    return {} as T;
  }

  return res.json();
}

export async function register(email: string, password: string): Promise<User> {
  return fetchApi<User>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  return fetchApi<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function logout(): Promise<void> {
  await fetchApi<{ message: string }>("/auth/logout", {
    method: "POST",
  });
}

export async function getCurrentUser(): Promise<User> {
  return fetchApi<User>("/auth/me");
}

export async function getProjects(): Promise<Project[]> {
  return fetchApi<Project[]>("/projects");
}

export async function createProject(name: string): Promise<Project> {
  return fetchApi<Project>("/projects", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export async function getProject(projectId: number): Promise<Project> {
  return fetchApi<Project>(`/projects/${projectId}`);
}

export async function getTasks(projectId: number): Promise<Task[]> {
  return fetchApi<Task[]>(`/projects/${projectId}/tasks`);
}

export async function createTask(
  projectId: number,
  data: {
    title: string;
    description?: string;
    status?: "todo" | "in_progress" | "done";
    due_date?: string;
    assigned_user_id?: number;
  }
): Promise<Task> {
  return fetchApi<Task>(`/projects/${projectId}/tasks`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateTask(
  projectId: number,
  taskId: number,
  data: {
    title?: string;
    description?: string;
    status?: "todo" | "in_progress" | "done";
    due_date?: string;
    assigned_user_id?: number | null;
  }
): Promise<Task> {
  return fetchApi<Task>(`/projects/${projectId}/tasks/${taskId}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteTask(projectId: number, taskId: number): Promise<void> {
  await fetchApi<void>(`/projects/${projectId}/tasks/${taskId}`, {
    method: "DELETE",
  });
}
