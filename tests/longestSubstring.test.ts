import { lengthOfLongestSubstring } from '../src/longestSubstring';

describe('lengthOfLongestSubstring', () => {
    // Test basic examples from the issue
    it('should return 3 for "abcabcbb"', () => {
        expect(lengthOfLongestSubstring("abcabcbb")).toBe(3);
    });

    it('should return 1 for "bbbbb"', () => {
        expect(lengthOfLongestSubstring("bbbbb")).toBe(1);
    });

    it('should return 3 for "pwwkew"', () => {
        expect(lengthOfLongestSubstring("pwwkew")).toBe(3);
    });

    it('should return 0 for empty string', () => {
        expect(lengthOfLongestSubstring("")).toBe(0);
    });

    // Additional edge cases
    it('should return 1 for single character', () => {
        expect(lengthOfLongestSubstring("a")).toBe(1);
    });

    it('should return 2 for "au"', () => {
        expect(lengthOfLongestSubstring("au")).toBe(2);
    });

    it('should return 3 for "abc"', () => {
        expect(lengthOfLongestSubstring("abc")).toBe(3);
    });

    it('should return 1 for "aab"', () => {
        expect(lengthOfLongestSubstring("aab")).toBe(1);
    });

    it('should return 2 for "abba"', () => {
        expect(lengthOfLongestSubstring("abba")).toBe(2);
    });

    // Test with Unicode characters including emoji
    it('should handle Unicode characters correctly', () => {
        expect(lengthOfLongestSubstring("a😀b😀c")).toBe(5); // "a😀b😀c" - 5 chars
        expect(lengthOfLongestSubstring("😀😃😄😁")).toBe(4); // All unique emojis
        expect(lengthOfLongestSubstring("a😀a")).toBe(3); // "a😀a" - 3 chars with one repeat
    });

    // Test with special characters and spaces
    it('should handle special characters and spaces', () => {
        expect(lengthOfLongestSubstring("a b c")).toBe(5); // "a b c" - 5 chars with spaces
        expect(lengthOfLongestSubstring("a!@#$%^&*()")).toBe(10);
        expect(lengthOfLongestSubstring("   ")).toBe(1); // Only one unique character (space)
    });

    // Test with all same characters
    it('should handle strings with all same characters', () => {
        expect(lengthOfLongestSubstring("aaaaaa")).toBe(1);
        expect(lengthOfLongestSubstring("bbbb")).toBe(1);
    });

    // Test with no repeating characters
    it('should handle strings with no repeating characters', () => {
        expect(lengthOfLongestSubstring("abcdef")).toBe(6);
        expect(lengthOfLongestSubstring("abcdefghijklmnopqrstuvwxyz")).toBe(26);
    });
});