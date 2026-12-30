import { describe, it, expect } from "vitest";
import { voteReply } from "./voteReply.ts";
import { makeReply } from "../../test/factories.ts";

describe("voteReply", () => {
  it("adds 1 for a new upvote and leaves other replies alone", () => {
    const replies = [
      makeReply({ id: 1, score: 12 }),
      makeReply({ id: 2, score: 10 }),
    ];

    const result = voteReply(replies, 1, "up");

    expect(result.map((r) => r.score)).toEqual([13, 10]);
    expect(result[0].userVote).toBe("up");
  });

  it("subtracts 1 for a new downvote, even below 0", () => {
    const replies = [makeReply({ id: 1, score: 0 })];

    const result = voteReply(replies, 1, "down");

    expect(result[0].score).toBe(-1);
    expect(result[0].userVote).toBe("down");
  });

  it("undoes an upvote", () => {
    const replies = [makeReply({ id: 1, score: 13, userVote: "up" })];

    const result = voteReply(replies, 1, "up");

    expect(result[0].score).toBe(12);
    expect(result[0].userVote).toBeNull();
  });

  it("undoes a downvote", () => {
    const replies = [makeReply({ id: 1, score: 11, userVote: "down" })];

    const result = voteReply(replies, 1, "down");

    expect(result[0].score).toBe(12);
    expect(result[0].userVote).toBeNull();
  });

  it("switches from up to down", () => {
    const replies = [makeReply({ id: 1, score: 13, userVote: "up" })];

    const result = voteReply(replies, 1, "down");

    expect(result[0].score).toBe(11);
    expect(result[0].userVote).toBe("down");
  });

  it("switches from down to up", () => {
    const replies = [makeReply({ id: 1, score: 11, userVote: "down" })];

    const result = voteReply(replies, 1, "up");

    expect(result[0].score).toBe(13);
    expect(result[0].userVote).toBe("up");
  });

  it("changes nothing when the id doesn't exist", () => {
    const replies = [makeReply({ id: 1, score: 12 })];

    const result = voteReply(replies, 4, "up");

    expect(result).toEqual(replies);
  });

  it("doesn't change the original reply", () => {
    const replies = [makeReply({ id: 1, score: 12 })];

    voteReply(replies, 1, "up");

    expect(replies[0].score).toBe(12);
    expect(replies[0].userVote).toBeNull();
  });
});