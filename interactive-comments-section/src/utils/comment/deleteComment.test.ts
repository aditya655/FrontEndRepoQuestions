import {describe,it,expect} from "vitest";
import type {Comment,Reply} from "../../types.ts";
import {deleteComment} from "./deleteComment.ts";

/*
  export type Comment = {
    id:number;
    content:string;
    createdAt: string;
    score:number;
    user:User;
    replies: Reply[];
  };

 
*/

function makeComment(overrides: Partial<Comment> = {}): Comment {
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
    ...overrides,
  };
}
 
/*
  export type Reply = {
    id:number;
    content:string;
    createdAt:string;
    score:number;
    replyingTo:string;
    user:User;
  }
*/





function makeReply(overrides:Partial<Reply> = {}):Reply{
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
    ...overrides,
  };
}

describe("deleteComment", () => {
  it("deletes comment by finding id if it exists", () => {
    // Arrange: wrong order on purpose
    const comments:Comment[] = [
      makeComment({ id: 1, score: 2 }),
      makeComment({ id: 2, score: 12 }),
      makeComment({ id: 3, score: 7 }),
    ];

    // Act
    const result = deleteComment(1,comments);

    // Assert: compare ids, in the order the README requires
    expect(result.map((c) => c.id)).toEqual([2, 3]);
  
  });
    

  it("can't delete comment that doesn't exist", () => {
    // Arrange: wrong order on purpose
    const comments = [
      makeComment({ id: 1, score: -2 }),
      makeComment({ id: 2, score: 12 }),
      makeComment({ id: 3, score: 0 }),
    ];

    // Act
    const result = deleteComment(4,comments);

    // Assert: compare ids, in the order the README requires
    expect(result.map((c) => c.id)).toEqual([1,2,3]);
    expect(comments).toHaveLength(3);
  });

  it("returns an emtpy array when there are no commments", () => {
    // Arrange: wrong order on purpose
    const comments:Comment[] = [];

    // Act
     const result = deleteComment(1,comments);

    // Assert: compare ids, in the order the README requires
    expect(result).toEqual([]);
  });

  
  it("doesn't change length of original comments array", () => {
    // Arrange: wrong order on purpose
    const comments:Comment[] = [
      makeComment({ id: 1, score: 2 }),
      makeComment({ id: 2, score: 12 }),
      makeComment({ id: 3, score: 7 }),
    ];

    // Act
     deleteComment(1,comments);

    // Assert: compare ids, in the order the README requires
    expect(comments).toHaveLength(3);
  
  });

   it("removes a comment's replies along with it", () => {
    // Arrange: wrong order on purpose

    const replies:Reply[] = [
      makeReply({id:4})
    ];

    const comments:Comment[] = [
      makeComment({ id: 1,  replies}),
      makeComment({ id: 2,  }),
      makeComment({ id: 3,  }),
    ];

    // Act
     const result = deleteComment(1,comments);

    // Assert: compare ids, in the order the README requires
    expect(result.map((c) => c.id)).toEqual([2,3]);
    expect(result.map((c) => c.replies)).toEqual([[],[]]);
  });

});

