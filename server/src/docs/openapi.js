const openapiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Sakhi Women Empowerment Platform API",
    version: "2.0.0",
    description:
      "REST API powering Sakhi's personal safety center, emergency contacts, career hub, freelancing marketplace, mentorship workflow, and live dashboard.",
  },
  servers: [
    { url: "http://localhost:5000", description: "Local development" },
    {
      url: "https://sakhi-women-empowerment-platform-tc.vercel.app",
      description: "Production",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
  paths: {
    "/api/health": { get: { tags: ["System"], summary: "API & PostgreSQL health check" } },
    "/api/auth/register": { post: { tags: ["Auth"], summary: "Register a new user account" } },
    "/api/auth/login": { post: { tags: ["Auth"], summary: "Sign in and receive a JWT" } },
    "/api/auth/me": { get: { tags: ["Auth"], summary: "Get current authenticated user", security: [{ bearerAuth: [] }] } },
    "/api/auth/password": { patch: { tags: ["Auth"], summary: "Change account password", security: [{ bearerAuth: [] }] } },
    "/api/users/me": {
      get: { tags: ["Users"], summary: "Fetch user profile", security: [{ bearerAuth: [] }] },
      patch: { tags: ["Users"], summary: "Update user profile", security: [{ bearerAuth: [] }] },
    },
    "/api/dashboard/summary": {
      get: { tags: ["Dashboard"], summary: "Live dashboard metrics, checklist, upcoming sessions, and activity feed", security: [{ bearerAuth: [] }] },
    },
    "/api/contacts": {
      get: { tags: ["Emergency Contacts"], summary: "List emergency contacts", security: [{ bearerAuth: [] }] },
      post: { tags: ["Emergency Contacts"], summary: "Create an emergency contact", security: [{ bearerAuth: [] }] },
    },
    "/api/contacts/{id}": {
      put: { tags: ["Emergency Contacts"], summary: "Update an emergency contact", security: [{ bearerAuth: [] }] },
      delete: { tags: ["Emergency Contacts"], summary: "Delete an emergency contact", security: [{ bearerAuth: [] }] },
    },
    "/api/safety/sos": {
      post: { tags: ["Safety"], summary: "Activate Emergency SOS or log Safe Check-in with optional GPS coordinates", security: [{ bearerAuth: [] }] },
    },
    "/api/safety/events": {
      get: { tags: ["Safety"], summary: "List user emergency & check-in events", security: [{ bearerAuth: [] }] },
    },
    "/api/safety/events/{id}": {
      patch: { tags: ["Safety"], summary: "Update event status (ACTIVE, RESOLVED, CANCELLED)", security: [{ bearerAuth: [] }] },
    },
    "/api/jobs": {
      get: { tags: ["Jobs"], summary: "Search, filter, and paginate job listings" },
      post: { tags: ["Jobs"], summary: "Create a job listing (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/api/jobs/{id}": {
      get: { tags: ["Jobs"], summary: "Get job details by ID" },
      delete: { tags: ["Jobs"], summary: "Delete a job listing (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/api/freelancing": {
      get: { tags: ["Freelancing"], summary: "Search, filter, and paginate freelance opportunities" },
      post: { tags: ["Freelancing"], summary: "Create a freelance opportunity (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/api/freelancing/{id}": {
      get: { tags: ["Freelancing"], summary: "Get freelance opportunity details by ID" },
      delete: { tags: ["Freelancing"], summary: "Delete a freelance opportunity (ADMIN)", security: [{ bearerAuth: [] }] },
    },
    "/api/mentors": {
      get: { tags: ["Mentorship"], summary: "List & filter mentors" },
    },
    "/api/mentors/{id}": {
      get: { tags: ["Mentorship"], summary: "Get mentor profile by ID" },
    },
    "/api/mentors/{id}/request": {
      post: { tags: ["Mentorship"], summary: "Send a mentorship request", security: [{ bearerAuth: [] }] },
    },
    "/api/mentors/requests/me": {
      get: { tags: ["Mentorship"], summary: "List my mentorship requests and scheduled sessions", security: [{ bearerAuth: [] }] },
    },
    "/api/mentors/requests/{requestId}": {
      patch: { tags: ["Mentorship"], summary: "Update mentorship request status", security: [{ bearerAuth: [] }] },
    },
    "/api/mentors/requests/{requestId}/sessions": {
      post: { tags: ["Mentorship"], summary: "Schedule a mentorship session", security: [{ bearerAuth: [] }] },
    },
    "/api/mentors/sessions/{sessionId}": {
      patch: { tags: ["Mentorship"], summary: "Update mentorship session status", security: [{ bearerAuth: [] }] },
    },
  },
};

function renderDocsHtml() {
  const rows = Object.entries(openapiSpec.paths)
    .flatMap(([path, methods]) =>
      Object.entries(methods).map(([method, info]) => {
        const authBadge = info.security ? "🔒 Auth" : "Public";
        const tag = (info.tags || [])[0] || "API";
        return `
          <tr>
            <td><span class="badge ${method}">${method.toUpperCase()}</span></td>
            <td><code>${path}</code></td>
            <td>${tag}</td>
            <td>${info.summary || ""}</td>
            <td>${authBadge}</td>
          </tr>
        `;
      })
    )
    .join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Sakhi API Documentation</title>
  <style>
    body { font-family: Inter, system-ui, sans-serif; background: #fff8fb; color: #4c0519; margin: 0; padding: 32px 20px; }
    .container { max-width: 1050px; margin: 0 auto; }
    h1 { margin: 0 0 8px; }
    p { color: #667085; margin: 0 0 24px; }
    .card { background: #fff; border: 1px solid #f4c9d8; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(180,55,105,.08); }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 12px 16px; border-bottom: 1px solid #f9e1ea; text-align: left; font-size: 14px; }
    th { background: #fff1f6; font-size: 12px; letter-spacing: .06em; text-transform: uppercase; }
    code { background: #fff1f6; padding: 2px 6px; border-radius: 6px; font-size: 13px; }
    .badge { display: inline-block; min-width: 58px; text-align: center; padding: 3px 8px; border-radius: 999px; font-size: 11px; font-weight: 800; color: #fff; }
    .get { background: #0f766e; } .post { background: #d4145a; } .put { background: #b45309; } .patch { background: #6d28d9; } .delete { background: #b91c1c; }
    a { color: #d4145a; font-weight: 600; }
  </style>
</head>
<body>
  <div class="container">
    <h1>🌸 Sakhi API v${openapiSpec.info.version}</h1>
    <p>${openapiSpec.info.description} Raw OpenAPI spec: <a href="/api/openapi.json">/api/openapi.json</a></p>
    <div class="card">
      <table>
        <thead><tr><th>Method</th><th>Endpoint</th><th>Module</th><th>Description</th><th>Access</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </div>
</body>
</html>`;
}

module.exports = {
  openapiSpec,
  renderDocsHtml,
};
