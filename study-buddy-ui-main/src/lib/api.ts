const API_BASE_URL = "http://127.0.0.1:5000/api";

async function request(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = localStorage.getItem("token");
  const headers = {
    ...options.headers,
    "Content-Type": "application/json",
  };
  if (token) {
    headers["x-access-token"] = token;
  }
  const response = await fetch(url, { ...options, headers });
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

export const api = {
  login: (data: { email: string; password: any }) =>
    request("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  signup: (data: { name: string; email: string; password: any }) =>
    request("/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  logout: () => request("/logout", { method: "POST" }),
  getDashboard: () => request("/dashboard"),
  getTodayPlan: () => request("/today-plan"),
  getUpcomingExams: () => request("/upcoming-exams"),
  getSubjects: () => request("/subjects"),
  getCalendarByDate: (date: string) => request(`/calendar/${date}`),
  getProgress: () => request("/progress"),
  markTopicComplete: (topicId: number) => request(`/topics/${topicId}/complete`, { method: "POST" }),
  markTopicMissed: (topicId: number) => request(`/topics/${topicId}/missed`, { method: "POST" }),
  getSettings: () => request("/settings"),
  updateSettings: (data: { name: string, email: string, hours: number }) => request("/settings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }),
  addSubject: (data: { name: string; difficulty: number; exam_date: string; topics: string[] }) => request("/subjects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }),
};
