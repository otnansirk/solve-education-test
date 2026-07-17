import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { config } from "../../src/config";
import { app } from "../../src/index";

let server: any;
const credentialTest = {
  email: "alice@example.com",
  password: "password1"
};

describe("notes api", () => {
  let token: string;

  beforeAll(async () => {
    await new Promise<void>((resolve, reject) => {
      server = app.listen(config.port, () => resolve());
      server.on("error", (err: any) => {
        if (err.code === "EADDRINUSE") {
          server = null;
          resolve();
        } else {
          reject(err);
        }
      });
    });

    const resAlice = await fetch(`${config.baseURL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentialTest),
    });
    const dataAlice = await resAlice.json();
    token = dataAlice.token;
  });

  afterAll(async () => {
    if (server) {
      await new Promise<void>((resolve) => server.close(() => resolve()));
    }
  });

  it("should return 401 without authorization header", async () => {
    const response = await fetch(`${config.baseURL}/notes`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    expect(response.status).toBe(401);
    const data = await response.json();
    expect(data).toEqual({ error: "unauthorized" });
  });

  it("Get list notes", async () => {
    const response = await fetch(`${config.baseURL}/notes`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token,
      },
    });
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data).toBeDefined();
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
  });

  it("should create a note valid payload", async () => {
    const newNote = {
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. ",
    };

    const response = await fetch(`${config.baseURL}/notes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token,
      },
      body: JSON.stringify(newNote),
    });
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data).toBeDefined();
    expect(data).toHaveProperty("id");
    expect(typeof data.id).toBe("number");
  });

  it("should return 400 with short title", async () => {
    const invalidNote = {
      title: "short",
      body: "This is a valid body",
    };

    const response = await fetch(`${config.baseURL}/notes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token,
      },
      body: JSON.stringify(invalidNote),
    });
    expect(response.status).toBe(400);
  });

});
