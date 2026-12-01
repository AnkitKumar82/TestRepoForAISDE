/**
 * Finds the length of the longest substring without repeating characters.
 * Uses a sliding window approach with two pointers and a Set for O(n) time complexity.
 * 
 * @param s - The input string
 * @returns The length of the longest substring without repeating characters
 */
export function lengthOfLongestSubstring(s: string): number {
    if (s.length === 0) {
        return 0;
    }
    
    // Use a Set to track characters in current window
    const charSet = new Set<string>();
    let left = 0;
    let maxLength = 0;
    
    // Use sliding window technique with right pointer
    for (let right = 0; right < s.length; right++) {
        const currentChar = s[right];
        
        // If character is already in the window, shrink from left
        while (charSet.has(currentChar)) {
            charSet.delete(s[left]);
            left++;
        }
        
        // Add current character to set
        charSet.add(currentChar);
        
        // Update maximum length
        maxLength = Math.max(maxLength, right - left + 1);
    }
    
    return maxLength;
}