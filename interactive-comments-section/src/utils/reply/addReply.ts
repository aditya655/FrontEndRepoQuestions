import type { Reply } from "../../types.ts";

export function addReply(
  replies: Reply[],
  newReply: Reply,
): Reply[] {
  return [...replies, newReply];
}
