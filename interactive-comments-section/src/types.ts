
export type Image  = {
   png:string;
   webp:string;
};

export type User = {
   image:Image;
   username:string;
};

export type Reply = {
  id:number;
  content:string;
  createdAt:string;
  score:number;
  replyingTo:string;
  user:User;
  userVote: "up" | "down" | null;
};

export type Comment = {
  id:number;
  content:string;
  createdAt: string;
  score:number;
  user:User;
  userVote: "up" | "down" | null;
  replies: Reply[];
  
};

