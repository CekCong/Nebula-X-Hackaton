import { afterEach, describe, expect, it, vi } from "vitest";
import { API_BASE_URL, getHealth } from "./client";

afterEach(() => vi.unstubAllGlobals());

describe("same-origin API client", () => {
  it("uses the deployment origin instead of a machine-local fallback", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status: "ok", service: "scheduler-api" }),
    });
    vi.stubGlobal("fetch", fetchMock);

    expect(API_BASE_URL).toBe("");
    await expect(getHealth()).resolves.toEqual({
      status: "ok",
      service: "scheduler-api",
    });
    expect(fetchMock).toHaveBeenCalledWith("/api/health", { signal: undefined });
  });
});
