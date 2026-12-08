import {it,expect, describe} from 'vitest';
import {getAverage} from './getAverage';

describe('getAverage', () => {

  it('should return the average of an array of numbers', () => {
    expect(getAverage([80,92,61,73])).toBe(76);
  });

  it('should return NaN for an empty array', () => {
    expect(getAverage([])).toBeNaN();
  });

  it('should return the average of an array with one number', () => {
    expect(getAverage([42])).toBe(42);
  });

});