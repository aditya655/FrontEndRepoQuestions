import type {Comment} from '../types.ts'; 
import {describe,it,expect} from "vitest";
import {sortComments} from './sortComments.ts';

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
         image: {png: "test.png", webp: "test.webp"},
         username:"testuser",
       },
       replies:[],
       ...overrides,
    };
}

describe("sortComments", () => {
   it("sorts comments by score, highest first", () => {
      // Arrange: wrong order on purpose
      const comments = [
        makeComment({id:1,score:2}),
        makeComment({id:2, score:12}),
        makeComment({id:3, score: 7}),
      ];

      // Act
       const result = sortComments(comments);

      // Assert: compare ids, in the order the README requires
      expect(result.map((comment) => comment.score)).toEqual([12,7,2]);
   });

   it("sorts comments by score, highest first. For mixed numbers", () => {
      // Arrange: wrong order on purpose
      const comments = [
        makeComment({id:1,score:-2}),
        makeComment({id:2, score:12}),
        makeComment({id:3, score: 0}),
      ];

      // Act
       const result = sortComments(comments);

      // Assert: compare ids, in the order the README requires
      expect(result.map((comment) => comment.score)).toEqual([12,0,-2]);
   });

    it("sorts comments by score, highest first. For negative numbers", () => {
      // Arrange: wrong order on purpose
      const comments = [
        makeComment({id:1,score:-2}),
        makeComment({id:2, score:-12}),
        makeComment({id:3, score: -10}),
      ];

      // Act
       const result = sortComments(comments);

      // Assert: compare ids, in the order the README requires
      expect(result.map((comment) => comment.score)).toEqual([-2,-10,-12]);
   });

   it("sorts comments by score, highest first. For empty array", () => {
      // Arrange: wrong order on purpose
      const comments:Comment[] = [];

      // Act
       const result = sortComments(comments);

      // Assert: compare scores, in the order the README requires
      expect(result.map((comment) => comment.score)).toEqual([]);
   });
});





