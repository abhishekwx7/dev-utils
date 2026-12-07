import { describe, it, expect, vi } from "vitest";
import { getUserName } from "../src/user.js";

describe("getUsername", () => {
  it("should return the username", async () => {
    const fetchUser = vi.fn().mockResolvedValue({
      id: 1,
      name: "Alex",
    });

    const result = await getUserName(1, fetchUser);

    expect(result).toBe("Alex");
    expect(fetchUser).toHaveBeenCalledWith(1);
    expect(fetchUser).toHaveBeenCalledTimes(1);
  });

  it("should handle API failure", async () => {
    const fetchUser = vi.fn().mockRejectedValue(new Error("API unavailable"));

    await expect(getUserName(1, fetchUser)).rejects.toThrow("API unavailable");
  });
});
