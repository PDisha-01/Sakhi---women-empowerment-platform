const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");

process.env.NODE_ENV = "test";
process.env.JWT_SECRET = process.env.JWT_SECRET || "sakhi-test-secret-key-for-unit-tests";

const app = require("../server");
const { parsePositiveInt, parsePagination, buildMeta } = require("../src/lib/errors");
const {
  registerSchema,
  contactSchema,
  sosSchema,
  createSessionSchema,
} = require("../src/validators/schemas");

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, "127.0.0.1", () => {
      const address = server.address();
      baseUrl = `http://127.0.0.1:${address.port}`;
      resolve();
    });
  });
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

describe("Sakhi API Core & Security", () => {
  it("GET / returns service metadata and security headers", async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    assert.equal(res.headers.get("x-frame-options"), "DENY");
    assert.equal(res.headers.get("x-powered-by"), null);
    assert.ok(res.headers.get("x-request-id"));

    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.name, "Sakhi API");
    assert.equal(body.docs, "/api/docs");
  });

  it("GET /api/openapi.json returns a valid OpenAPI 3.0 spec", async () => {
    const res = await fetch(`${baseUrl}/api/openapi.json`);
    assert.equal(res.status, 200);
    const spec = await res.json();
    assert.equal(spec.openapi, "3.0.3");
    assert.ok(spec.paths["/api/safety/sos"]);
    assert.ok(spec.paths["/api/dashboard/summary"]);
    assert.ok(spec.paths["/api/mentors/{id}/request"]);
  });

  it("GET /api/docs serves HTML documentation page", async () => {
    const res = await fetch(`${baseUrl}/api/docs`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type"), /text\/html/);
    const html = await res.text();
    assert.match(html, /Sakhi API/);
  });

  it("returns 404 JSON for unknown routes", async () => {
    const res = await fetch(`${baseUrl}/api/does-not-exist`);
    assert.equal(res.status, 404);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.match(body.message, /Route not found/);
  });

  it("returns 400 JSON for malformed request JSON", async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{bad json",
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.equal(body.message, "Invalid JSON payload");
  });

  it("rejects unauthorized access to protected routes", async () => {
    const protectedEndpoints = [
      "/api/auth/me",
      "/api/users/me",
      "/api/dashboard/summary",
      "/api/contacts",
      "/api/safety/events",
      "/api/mentors/requests/me",
    ];

    for (const path of protectedEndpoints) {
      const res = await fetch(`${baseUrl}${path}`);
      assert.equal(res.status, 401, `Expected 401 for ${path}`);
    }
  });

  it("enforces ADMIN role on POST /api/jobs", async () => {
    const userToken = jwt.sign(
      { userId: 1, role: "WOMAN", email: "user@example.com" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    const res = await fetch(`${baseUrl}/api/jobs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${userToken}`,
      },
      body: JSON.stringify({}),
    });

    assert.equal(res.status, 403);
    const body = await res.json();
    assert.equal(body.success, false);
  });

  it("validates register payload before touching database", async () => {
    const res = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "A",
        email: "not-an-email",
        password: "short",
      }),
    });

    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.ok(Array.isArray(body.errors) && body.errors.length >= 2);
  });

  it("validates invalid route IDs with 400 instead of 500", async () => {
    const res = await fetch(`${baseUrl}/api/jobs/not-a-number`);
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.match(body.message, /Invalid job ID/);
  });

  it("rejects disallowed CORS origins", async () => {
    const res = await fetch(`${baseUrl}/`, {
      headers: { Origin: "https://evil-attacker.example" },
    });
    assert.equal(res.status, 403);
  });
});

describe("Validators & Helpers", () => {
  it("parsePositiveInt rejects invalid IDs", () => {
    assert.equal(parsePositiveInt("42"), 42);
    assert.throws(() => parsePositiveInt("0"));
    assert.throws(() => parsePositiveInt("-5"));
    assert.throws(() => parsePositiveInt("abc"));
  });

  it("parsePagination and buildMeta clamp values safely", () => {
    const p = parsePagination({ page: "2", limit: "500" });
    assert.deepEqual(p, { page: 2, limit: 50, skip: 50 });
    const meta = buildMeta(120, 2, 50);
    assert.equal(meta.totalPages, 3);
    assert.equal(meta.hasNext, true);
    assert.equal(meta.hasPrev, true);
  });

  it("schemas validate contact, SOS, registration, and session payloads", () => {
    assert.equal(
      registerSchema.safeParse({
        name: "Riya",
        email: "RIYA@EXAMPLE.COM",
        password: "StrongPassword123",
        phone: "9876543210",
      }).success,
      true
    );

    assert.equal(
      contactSchema.safeParse({ name: "Mom", phone: "12345" }).success,
      false
    );

    assert.equal(
      sosSchema.safeParse({ latitude: 200, longitude: 77 }).success,
      false
    );

    const futureIso = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    assert.equal(
      createSessionSchema.safeParse({ scheduledAt: futureIso, duration: 45 }).success,
      true
    );
  });
});
