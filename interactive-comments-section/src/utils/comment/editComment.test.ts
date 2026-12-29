import { describe, it, expect } from "vitest";
import { editComment } from "./editComment.ts";
import { makeComment } from "../../test/factories.ts";

describe("editComment", ()=> {
  it("returns new array with edited comment", () => {
     const comments = [
      makeComment({ id: 1, content: "First" }),
      makeComment({ id: 2, content: "Second" }),
      makeComment({ id: 3, content: "Third" }),
    ];

    const result = editComment(comments,2,"edited comment");

    expect(result.map((c) => c.content)).toEqual(["First","edited comment","Third"]);
  });


  it("only edits a comment that already exists", () => {

     const comments = [
      makeComment({ id: 1, content: "First" }),
      makeComment({ id: 2, content: "Second" }),
      makeComment({ id: 3, content: "Third" }),
    ];

    const result = editComment(comments,4,"edited comment");

    expect(result.map((c) => c.content)).toEqual(["First", "Second", "Third"]);

  });

  it("doesn't change original comments", () => {

     const comments = [
      makeComment({ id: 1, content: "First" }),
      makeComment({ id: 2, content: "Second" }),
      makeComment({ id: 3, content: "Third" }),
    ];

    editComment(comments,2,"edited comment");

    expect(comments[1].content).toBe("Second");

  });
});