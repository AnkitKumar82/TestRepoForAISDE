/**
 * Finds the longest palindromic substring in a given string.
 * Uses the expand-around-center approach with O(n²) time complexity.
 * 
 * @param s - The input string
 * @returns The longest palindromic substring
 */
export function longestPalindrome(s: string): string {
    if (s.length === 0) {
        return "";
    }
    
    let start = 0;
    let maxLength = 1;
    
    // Helper function to expand around center and return length of palindrome
    function expandAroundCenter(left: number, right: number): number {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            left--;
            right++;
        }
        return right - left - 1;
    }
    
    for (let i = 0; i < s.length; i++) {
        // Check for odd-length palindromes (center at i)
        const len1 = expandAroundCenter(i, i);
        // Check for even-length palindromes (center between i and i+1)
        const len2 = expandAroundCenter(i, i + 1);
        
        // Get the maximum length palindrome centered at position i
        const currentMax = Math.max(len1, len2);
        
        // Update global maximum if we found a longer palindrome
        if (currentMax > maxLength) {
            maxLength = currentMax;
            // Calculate the start index of this palindrome
            start = i - Math.floor((currentMax - 1) / 2);
        }
    }
    
    return s.substring(start, start + maxLength);
}