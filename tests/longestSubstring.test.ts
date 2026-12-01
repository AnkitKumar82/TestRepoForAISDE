import { lengthOfLongestSubstring } from '../src/longestSubstring';

describe('lengthOfLongestSubstring', () => {
    // Test the provided examples
    test('Example 1: "abcabcbb" should return 3', () => {
        expect(lengthOfLongestSubstring("abcabcbb")).toBe(3);
    });

    test('Example 2: "bbbbb" should return 1', () => {
        expect(lengthOfLongestSubstring("bbbbb")).toBe(1);
    });

    test('Example 3: "pwwkew" should return 3', () => {
        expect(lengthOfLongestSubstring("pwwkew")).toBe(3);
    });

    test('Example 4: "" should return 0', () => {
        expect(lengthOfLongestSubstring("")).toBe(0);
    });

    // Additional edge cases
    test('Single character string "a" should return 1', () => {
        expect(lengthOfLongestSubstring("a")).toBe(1);
    });

    test('All same characters "aaaa" should return 1', () => {
        expect(lengthOfLongestSubstring("aaaa")).toBe(1);
    });

    test('All unique characters "abcdef" should return 6', () => {
        expect(lengthOfLongestSubstring("abcdef")).toBe(6);
    });

    test('Repeated at end "abcabc" should return 3', () => {
        expect(lengthOfLongestSubstring("abcabc")).toBe(3);
    });

    test('With spaces and special characters "a b c" should return 5', () => {
        expect(lengthOfLongestSubstring("a b c")).toBe(5);
    });

    test('Unicode characters "αβγαβγ" should return 3', () => {
        expect(lengthOfLongestSubstring("αβγαβγ")).toBe(3);
    });

    test('Emoji string "😀😃😄😁😆" should return 5', () => {
        expect(lengthOfLongestSubstring("😀😃😄😁😆")).toBe(5);
    });

    test('Mixed Unicode and ASCII "abcαβγabc" should return 6', () => {
        expect(lengthOfLongestSubstring("abcαβγabc")).toBe(6);
    });
});