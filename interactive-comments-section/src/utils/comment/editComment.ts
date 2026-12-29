import type { Comment } from "../../types.ts";

export function editComment(comments:Comment[], id:number,content:string):Comment[] {

  const newComments:Comment[] = [];

  for(let i = 0; i < comments.length; i++) {
    if(comments[i].id === id) 
      newComments.push({ ...comments[i], content: content });
    else
      newComments.push(comments[i]);
  }
  return newComments;

}