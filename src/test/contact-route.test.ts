// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.fn();
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

const { POST } = await import("@/app/api/contact/route");

const ORIGIN = "http://localhost:3000";
let ip = 0;

/** A request as the site's own form would send it; each gets its own IP unless given one. */
function post(body: unknown, init: { origin?: string | null; ip?: string } = {}) {
  const headers: Record<string, string> = {
    "content-type": "application/json",
    "x-real-ip": init.ip ?? `10.0.0.${++ip}`,
  };
  if (init.origin !== null) headers["origin"] = init.origin ?? ORIGIN;
  return POST(
    new Request(`${ORIGIN}/api/contact`, {
      method: "POST",
      headers,
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

const valid = () => ({
  name: "Asha Rao",
  email: "asha@example.com",
  enquiry: "hiring",
  message: "We are hiring a web developer.",
  startedAt: Date.now() - 10_000,
  website: "",
});

beforeEach(() => {
  vi.stubEnv("RESEND_API_KEY", "re_test");
  send.mockReset();
  send.mockResolvedValue({ data: { id: "1" }, error: null, headers: null });
});

afterEach(() => vi.unstubAllEnvs());

describe("POST /api/contact", () => {
  it("sends a valid message with Reply-To set to the visitor", async () => {
    const res = await post(valid());
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(send).toHaveBeenCalledTimes(1);
    const [payload, options] = send.mock.calls[0]!;
    expect(payload.replyTo).toBe("asha@example.com");
    expect(payload.subject).toBe("Portfolio: Hiring for a role from Asha Rao");
    expect(payload.text).toContain("Enquiry: Hiring for a role");
    expect(payload.text).toContain("We are hiring a web developer.");
    expect(options.idempotencyKey).toMatch(/^contact-[0-9a-f]{64}$/);
  });

  it("rejects a request from another site", async () => {
    expect((await post(valid(), { origin: "https://evil.example" })).status).toBe(403);
    expect((await post(valid(), { origin: null })).status).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });

  it("names the field to fix when one is invalid", async () => {
    const res = await post({ ...valid(), email: "asha@" });
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ ok: false, field: "email" });
    const bad = await post({ ...valid(), enquiry: "spam" });
    expect(await bad.json()).toMatchObject({ field: "enquiry" });
    expect(send).not.toHaveBeenCalled();
  });

  it("strips line breaks from the name, so no header can be injected", async () => {
    await post({ ...valid(), name: "Asha\r\nBcc: x@example.com" });
    expect(send.mock.calls[0]![0].subject).toBe(
      "Portfolio: Hiring for a role from AshaBcc: x@example.com",
    );
  });

  it("answers bots with a quiet success and sends nothing", async () => {
    expect(await (await post({ ...valid(), website: "spam.example" })).json()).toEqual({
      ok: true,
    });
    expect(await (await post({ ...valid(), startedAt: Date.now() })).json()).toEqual({ ok: true });
    expect(send).not.toHaveBeenCalled();
  });

  it("refuses bodies that are not JSON or are too large", async () => {
    expect((await post("not json")).status).toBe(400);
    expect((await post({ ...valid(), message: "x".repeat(20_000) })).status).toBe(413);
  });

  it("limits each visitor to 5 messages per window", async () => {
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) statuses.push((await post(valid(), { ip: "10.9.9.9" })).status);
    expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
  });

  it("reports a missing API key without sending", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const res = await post(valid());
    expect(res.status).toBe(503);
    expect(send).not.toHaveBeenCalled();
  });

  it("handles a Resend failure gracefully", async () => {
    send.mockResolvedValue({
      data: null,
      error: { name: "validation_error", message: "bad" },
      headers: null,
    });
    const res = await post(valid());
    expect(res.status).toBe(502);
    expect(await res.json()).toMatchObject({ ok: false });

    send.mockRejectedValue(new Error("network down"));
    expect((await post(valid())).status).toBe(502);
  });
});
