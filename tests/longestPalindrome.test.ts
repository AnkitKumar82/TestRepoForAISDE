import { longestPalindrome } from "../src/longestPalindrome";

describe("longestPalindrome", () => {
    test("should return empty string for empty input", () => {
        expect(longestPalindrome("")).toBe("");
    });

    test("should return single character for single character input", () => {
        expect(longestPalindrome("a")).toBe("a");
    });

    test("should find longest palindrome in 'babad'", () => {
        const result = longestPalindrome("babad");
        expect(result).toBeOneOf(["bab", "aba"]);
    });

    test("should find longest palindrome in 'cbbd'", () => {
        expect(longestPalindrome("cbbd")).toBe("bb");
    });

    test("should handle 'ac' case", () => {
        const result = longestPalindrome("ac");
        expect(result).toBeOneOf(["a", "c"]);
    });

    test("should handle palindrome that is entire string", () => {
        expect(longestPalindrome("racecar")).toBe("racecar");
    });

    test("should handle unicode characters including emoji", () => {
        expect(longestPalindrome("😀a😀")).toBe("😀a😀");
    });

    test("should handle all same characters", () => {
        expect(longestPalindrome("aaaa")).toBe("aaaa");
    });

    test("should handle even length palindrome", () => {
        expect(longestPalindrome("abccba")).toBe("abccba");
    });

    test("should handle odd length palindrome", () => {
        expect(longestPalindrome("abcba")).toBe("abcba");
    });

    test("should handle case sensitivity", () => {
        expect(longestPalindrome("Aa")).toBe("A");
        // Note: "A" is returned because it's the first longest palindrome found
    });

    test("should handle string with spaces and special characters", () => {
        expect(longestPalindrome("a man a plan a canal panama")).toBe("a man a plan a canal panama");
    });
});