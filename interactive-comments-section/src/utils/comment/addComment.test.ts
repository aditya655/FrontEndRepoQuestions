import type { Comment } from "../../types.ts";
import { describe, it, expect } from "vitest";
import { addComment } from "./addComment.ts";

function makeComment(overrides: Partial<Comment> = {}): Comment {
  return {
    id: 1,
    content: "New Comment",
    createdAt: "now",
    score: 0,
    user: {
      image: { png: "test.png", webp: "test.webp" },
      username: "testuser",
    },
    replies: [],
    ...overrides,
  };
}

describe("addComment", () => {
  it("returns new array with new comment added", () => {
    const comments = [
      makeComment({ id: 1, content: "First" }),
      makeComment({ id: 2, content: "Second" }),
      makeComment({ id: 3, content: "Third" }),
    ];

    const newComment: Comment = makeComment({ id: 4, content: "New Comment" });

    const result = addComment(comments, newComment);

    expect(result.map((c) => c.id)).toEqual([1, 2, 3, 4]);
  });
});

describe("addComment", () => {
  it("returns new array with new comment added to the empty array", () => {
    const comments: Comment[] = [];

    const newComment: Comment = makeComment({ id: 1, content: "New Comment" });

    const result = addComment(comments, newComment);

    expect(result.map((c) => c.id)).toEqual([1]);
  });
});

describe("addComment", () => {
  it("returns new array with new comment added to the array and checks if the original array wasn't changed", () => {
    const comments = [
      makeComment({ id: 1, content: "First" }),
      makeComment({ id: 2, content: "Second" }),
      makeComment({ id: 3, content: "Third" }),
    ];

    const newComment: Comment = makeComment({ id: 4, content: "New Comment" });

    addComment(comments, newComment);

    expect(comments).toHaveLength(3);
  });
});
