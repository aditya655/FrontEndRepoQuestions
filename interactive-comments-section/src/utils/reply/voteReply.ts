import type { Reply } from "../../types.ts";

export function voteReply(replies: Reply[], id: number, vote: "up" | "down"): Reply[] {
  const newReply: Reply[] = [];

  for (let i = 0; i < replies.length; i++) {
    if (id === replies[i].id) {
      if (vote === "up") {

        if (replies[i].userVote === null)
          newReply.push({ ...replies[i], score: replies[i].score + 1, userVote: "up" });

        else if (replies[i].userVote === "up")
          newReply.push({ ...replies[i], score: replies[i].score - 1, userVote: null });

        else
          newReply.push({ ...replies[i], score: replies[i].score + 2, userVote: "up", });

      } 
      
      else {

        if (replies[i].userVote === null)
          newReply.push({ ...replies[i], score: replies[i].score - 1, userVote: "down" });

        else if (replies[i].userVote === "down")
          newReply.push({ ...replies[i], score: replies[i].score + 1, userVote: null });

        else
          newReply.push({ ...replies[i], score: replies[i].score - 2, userVote: "down", });

      }
      
    }
    else{
        newReply.push(replies[i]);
      }
  }

  return newReply;
}
