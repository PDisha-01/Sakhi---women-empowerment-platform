const DEFAULT_API_URL = import.meta.env.DEV
  ? "http://localhost:5000"
  : "https://sakhi-women-empowerment-platform-tc.vercel.app";

export const API_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/$/, "");

export const TOKEN_KEY = "sakhi_token";

let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

function buildQuery(params) {
  if (!params) return "";
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "" && value !== "all") {
      searchParams.set(key, String(value));
    }
  });
  const qs = searchParams.toString();
  return qs ? `?${qs}` : "";
}

export class ApiError extends Error {
  constructor(message, status, errors = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

export async function apiRequest(path, options = {}) {
  const { method = "GET", body, params, auth = true, signal } = options;

  const headers = {};
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const token = getToken();
  if (auth && token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_URL}${path}${buildQuery(params)}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (networkError) {
    if (networkError?.name === "AbortError") {
      throw networkError;
    }
    throw new ApiError(
      "Unable to reach the Sakhi server. Please check your connection and try again.",
      0
    );
  }

  let data = null;
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    data = await response.json();
  }

  if (!response.ok) {
    if (response.status === 401 && auth && token && typeof unauthorizedHandler === "function") {
      unauthorizedHandler();
    }

    const message =
      data?.errors?.[0]?.message ||
      data?.message ||
      `Request failed (${response.status})`;

    throw new ApiError(message, response.status, data?.errors || null);
  }

  return data;
}

export const api = {
  // Auth
  login: (credentials) =>
    apiRequest("/api/auth/login", { method: "POST", body: credentials, auth: false }),
  register: (payload) =>
    apiRequest("/api/auth/register", { method: "POST", body: payload, auth: false }),
  me: () => apiRequest("/api/users/me"),
  updateProfile: (payload) =>
    apiRequest("/api/users/me", { method: "PATCH", body: payload }),
  changePassword: (payload) =>
    apiRequest("/api/auth/password", { method: "PATCH", body: payload }),

  // Dashboard
  getDashboardSummary: () => apiRequest("/api/dashboard/summary"),

  // Contacts
  getContacts: () => apiRequest("/api/contacts"),
  createContact: (payload) =>
    apiRequest("/api/contacts", { method: "POST", body: payload }),
  updateContact: (id, payload) =>
    apiRequest(`/api/contacts/${id}`, { method: "PUT", body: payload }),
  deleteContact: (id) =>
    apiRequest(`/api/contacts/${id}`, { method: "DELETE" }),

  // Safety
  triggerSafetyEvent: (payload) =>
    apiRequest("/api/safety/sos", { method: "POST", body: payload }),
  getSafetyEvents: (limit = 20) =>
    apiRequest("/api/safety/events", { params: { limit } }),
  updateSafetyEventStatus: (id, status) =>
    apiRequest(`/api/safety/events/${id}`, { method: "PATCH", body: { status } }),

  // Jobs
  getJobs: (params) => apiRequest("/api/jobs", { params, auth: false }),
  getJobById: (id) => apiRequest(`/api/jobs/${id}`, { auth: false }),

  // Freelancing
  getFreelance: (params) => apiRequest("/api/freelancing", { params, auth: false }),

  // Mentorship
  getMentors: (params) => apiRequest("/api/mentors", { params, auth: false }),
  requestMentorship: (mentorId, message) =>
    apiRequest(`/api/mentors/${mentorId}/request`, {
      method: "POST",
      body: { message },
    }),
  getMyMentorshipRequests: () => apiRequest("/api/mentors/requests/me"),
  updateMentorshipRequestStatus: (requestId, status) =>
    apiRequest(`/api/mentors/requests/${requestId}`, {
      method: "PATCH",
      body: { status },
    }),
  scheduleMentorshipSession: (requestId, payload) =>
    apiRequest(`/api/mentors/requests/${requestId}/sessions`, {
      method: "POST",
      body: payload,
    }),
  updateSessionStatus: (sessionId, status) =>
    apiRequest(`/api/mentors/sessions/${sessionId}`, {
      method: "PATCH",
      body: { status },
    }),
};
