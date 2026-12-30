import type { Comment } from "../../types.ts";

export function voteComment(comments: Comment[], id: number, vote: "up" | "down"): Comment[] {
  const newComment: Comment[] = [];

  for (let i = 0; i < comments.length; i++) {
    if (id === comments[i].id) {
      if (vote === "up") {

        if (comments[i].userVote === null)
          newComment.push({ ...comments[i], score: comments[i].score + 1, userVote: "up" });

        else if (comments[i].userVote === "up")
          newComment.push({ ...comments[i], score: comments[i].score - 1, userVote: null });

        else
          newComment.push({ ...comments[i], score: comments[i].score + 2, userVote: "up", });

      } 
      
      else {

        if (comments[i].userVote === null)
          newComment.push({ ...comments[i], score: comments[i].score - 1, userVote: "down" });

        else if (comments[i].userVote === "down")
          newComment.push({ ...comments[i], score: comments[i].score + 1, userVote: null });

        else
          newComment.push({ ...comments[i], score: comments[i].score - 2, userVote: "down", });

      }
      
    }
    else{
        newComment.push(comments[i]);
      }
  }

  return newComment;
}
