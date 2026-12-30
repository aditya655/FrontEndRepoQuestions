import type { Reply } from "../../types.ts";

export function editReply(replies:Reply[], id:number,content:string):Reply[] {

  const newReplies:Reply[] = [];

  for(let i = 0; i < replies.length; i++) {
    if(replies[i].id === id) 
      newReplies.push({ ...replies[i], content: content });
    else
      newReplies.push(replies[i]);
  }
  return newReplies;

}