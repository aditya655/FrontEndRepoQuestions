import type {Comment} from "../../types.ts";

export function deleteComment(id:number, comments:Comment[]):Comment[]{
 return comments.filter((c) => c.id !== id);
  
}