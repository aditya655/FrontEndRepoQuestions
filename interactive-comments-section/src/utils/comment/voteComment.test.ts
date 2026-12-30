import { describe, it, expect } from "vitest";
import { voteComment } from "./voteComment.ts";
import { makeComment } from "../../test/factories.ts";

describe("voteComment", () => {
  it("adds 1 for a new upvote and leaves other comments alone", () => {
    const comments = [
      makeComment({ id: 1, score: 12 }),
      makeComment({ id: 2, score: 10 }),
    ];

    const result = voteComment(comments, 1, "up");

    expect(result.map((c) => c.score)).toEqual([13, 10]);
    expect(result[0].userVote).toBe("up");
  });

  it("subtracts 1 for a new downvote, even below 0", () => {
    const comments = [makeComment({ id: 1, score: 0 })];

    const result = voteComment(comments, 1, "down");

    expect(result[0].score).toBe(-1);
    expect(result[0].userVote).toBe("down");
  });

  it("undoes an upvote", () => {
    const comments = [makeComment({ id: 1, score: 13, userVote: "up" })];

    const result = voteComment(comments, 1, "up");

    expect(result[0].score).toBe(12);
    expect(result[0].userVote).toBeNull();
  });

  it("undoes a downvote", () => {
    const comments = [makeComment({ id: 1, score: 11, userVote: "down" })];

    const result = voteComment(comments, 1, "down");

    expect(result[0].score).toBe(12);
    expect(result[0].userVote).toBeNull();
  });

  it("switches from up to down", () => {
    const comments = [makeComment({ id: 1, score: 13, userVote: "up" })];

    const result = voteComment(comments, 1, "down");

    expect(result[0].score).toBe(11);
    expect(result[0].userVote).toBe("down");
  });

  it("switches from down to up", () => {
    const comments = [makeComment({ id: 1, score: 11, userVote: "down" })];

    const result = voteComment(comments, 1, "up");

    expect(result[0].score).toBe(13);
    expect(result[0].userVote).toBe("up");
  });

  it("changes nothing when the id doesn't exist", () => {
    const comments = [makeComment({ id: 1, score: 12 })];

    const result = voteComment(comments, 4, "up");

    expect(result).toEqual(comments);
  });

  it("doesn't change the original comment", () => {
    const comments = [makeComment({ id: 1, score: 12 })];

    voteComment(comments, 1, "up");

    expect(comments[0].score).toBe(12);
    expect(comments[0].userVote).toBeNull();
  });
});