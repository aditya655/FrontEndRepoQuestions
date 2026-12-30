import type {Comment,Reply} from "../types.ts";

export function makeComment(overrides: Partial<Comment> = {}): Comment {
  return {
    id: 1,
    content: "Test comment",
    createdAt: "1 day ago",
    score: 0,
    user: {
      image: { png: "test.png", webp: "test.webp" },
      username: "testuser",
    },
    replies: [],
    userVote:null,
    ...overrides,
  };
}

export function makeReply(overrides:Partial<Reply> = {}):Reply{
  return {
    id: 4,
    content: "Test reply",
    createdAt: "1 day ago",
    score: 0,
    replyingTo:"testuser",
    user:{
      image: {png:"test.png", webp: "test.webp"},
      username: "replyuser",
    },
    userVote: null,
    ...overrides,
  };
}