import type { Reply } from "../../types.ts";
import { describe, it, expect } from "vitest";
import { addReply } from "./addReply.ts";
import { makeReply } from "../../test/factories.ts";

describe("addReply", () => {
  it("returns new array with new reply added", () => {
    const replies = [
      makeReply({ id: 1, content: "First" }),
      makeReply({ id: 2, content: "Second" }),
      makeReply({ id: 3, content: "Third" }),
    ];

    const newReply: Reply = makeReply({ id: 4, content: "New Reply" });

    const result = addReply(replies, newReply);

    expect(result.map((r) => r.id)).toEqual([1, 2, 3, 4]);
  });
});

describe("addReply", () => {
  it("returns new array with new reply added to the empty array", () => {
    const replies: Reply[] = [];

    const newReply: Reply = makeReply({ id: 1, content: "New Reply" });

    const result = addReply(replies, newReply);

    expect(result.map((r) => r.id)).toEqual([1]);
  });
});

describe("addReply", () => {
  it("returns new array with new reply added to the array and checks if the original array wasn't changed", () => {
    const replies = [
      makeReply({ id: 1, content: "First" }),
      makeReply({ id: 2, content: "Second" }),
      makeReply({ id: 3, content: "Third" }),
    ];

    const newReply: Reply = makeReply({ id: 4, content: "New Reply" });

    addReply(replies, newReply);

    expect(replies).toHaveLength(3);
  });
});
