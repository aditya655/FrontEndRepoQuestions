import type { Comment } from "../../types.ts";

export function sortComments(comments: Comment[]): Comment[] {
  return comments.toSorted((a, b) => b.score - a.score);
}
