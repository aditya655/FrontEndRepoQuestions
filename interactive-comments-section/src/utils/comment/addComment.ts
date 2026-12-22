import type { Comment } from "../../types.ts";

export function addComment(
  comments: Comment[],
  newComment: Comment,
): Comment[] {
  return [...comments, newComment];
}
