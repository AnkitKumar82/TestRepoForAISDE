export function lengthOfLongestSubstring(s: string): number {
  if (s.length === 0) return 0;

  const charIndexMap = new Map<string, number>();
  let maxLen = 0;
  let start = 0;

  for (let end = 0; end < s.length; end++) {
    const char = s[end];

    // If character is already in the map and within current window
    if (charIndexMap.has(char) && charIndexMap.get(char)! >= start) {
      // Move start to after the last occurrence of this character
      start = charIndexMap.get(char)! + 1;
    }

    // Update the last seen index of this character
    charIndexMap.set(char, end);

    // Update max length
    maxLen = Math.max(maxLen, end - start + 1);
  }

  return maxLen;
}