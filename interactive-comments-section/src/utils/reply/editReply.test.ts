import { describe, it, expect } from "vitest";
import { editReply } from "./editReply.ts";
import { makeReply } from "../../test/factories.ts";

describe("editReply", ()=> {
  it("returns new array with edited reply", () => {
     const replies = [
      makeReply({ id: 1, content: "First" }),
      makeReply({ id: 2, content: "Second" }),
      makeReply({ id: 3, content: "Third" }),
    ];

    const result = editReply(replies,2,"edited reply");

    expect(result.map((r) => r.content)).toEqual(["First","edited reply","Third"]);
  });


  it("only edits a reply that already exists", () => {

     const replies = [
      makeReply({ id: 1, content: "First" }),
      makeReply({ id: 2, content: "Second" }),
      makeReply({ id: 3, content: "Third" }),
    ];

    const result = editReply(replies,4,"edited reply");

    expect(result.map((r) => r.content)).toEqual(["First", "Second", "Third"]);

  });

  it("doesn't change original replies", () => {

     const replies = [
      makeReply({ id: 1, content: "First" }),
      makeReply({ id: 2, content: "Second" }),
      makeReply({ id: 3, content: "Third" }),
    ];

    editReply(replies,2,"edited reply");

    expect(replies[1].content).toBe("Second");

  });
});