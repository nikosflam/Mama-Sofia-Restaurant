import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { POST } from "./route";

// A fake sender, so the test never emails anyone.
const { send } = vi.hoisted(() => ({ send: vi.fn() }));

vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

const validMessage = {
  firstname: "Maria",
  lastname: "Papadopoulou",
  email: "maria@example.com",
  message: "A table for four on Friday, please.",
};

function post(body: object) {
  return POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "x-forwarded-for": "203.0.113.1" },
      body: JSON.stringify(body),
    }),
  );
}

beforeEach(() => {
  vi.stubEnv("RESEND_API_KEY", "test-key");
  vi.stubEnv("CONTACT_TO_EMAIL", "owner@example.com");
  send.mockResolvedValue({ error: null });
});

afterEach(() => {
  vi.unstubAllEnvs();
});

it("limits valid messages to 5, without counting validation mistakes", async () => {
  for (let i = 0; i < 6; i++) {
    expect((await post({ ...validMessage, email: "nope" })).status).toBe(400);
  }

  for (let i = 0; i < 5; i++) {
    expect((await post(validMessage)).status).toBe(200);
  }
  expect((await post(validMessage)).status).toBe(429);
  expect(send).toHaveBeenCalledTimes(5);
});
