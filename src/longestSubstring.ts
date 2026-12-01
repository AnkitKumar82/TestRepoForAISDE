/**
 * Finds the length of the longest substring without repeating characters.
 * Uses a sliding window approach with a Set for efficient duplicate detection.
 * 
 * @param s - Input string
 * @returns The length of the longest substring without repeating characters
 */
export function lengthOfLongestSubstring(s: string): number {
    if (s.length === 0) {
        return 0;
    }
    
    let left = 0;
    let maxLength = 0;
    const charSet = new Set<string>();
    
    for (let right = 0; right < s.length; right++) {
        const currentChar = s[right];
        
        // If character is already in the window, shrink from left
        while (charSet.has(currentChar)) {
            const leftChar = s[left];
            charSet.delete(leftChar);
            left++;
        }
        
        // Add current character to set
        charSet.add(currentChar);
        
        // Update max length
        maxLength = Math.max(maxLength, right - left + 1);
    }
    
    return maxLength;
}