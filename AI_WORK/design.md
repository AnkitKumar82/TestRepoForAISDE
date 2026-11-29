# Design Document: Longest Substring Without Repeating Characters

## Issue Summary

Implement a TypeScript function `lengthOfLongestSubstring(s: string): number` that finds the length of the longest substring without repeating characters. The implementation must:

- Use an efficient sliding-window algorithm with O(n) time complexity
- Achieve O(min(n, character set size)) space complexity
- Handle empty strings and single-character strings correctly
- Support Unicode characters (including emoji)
- Include unit tests in `tests/longestSubstring.test.ts`
- Not introduce unnecessary dependencies

## Repository Evidence

- **Repository root**: Contains only `.git` directory and `README.md` file
- **src/ directory**: Does not exist - needs to be created
- **tests/ directory**: Does not exist - needs to be created
- **package.json**: Does not exist - minimal project setup
- **Git status**: Clean, no uncommitted changes

The repository is essentially empty except for the README.md file. This is a new TypeScript project that requires:
1. Creating `src/` directory with the implementation
2. Creating `tests/` directory with unit tests
3. Optionally adding `package.json` for project configuration

## Assumptions

1. **Project Setup**: Since no `package.json` exists, we assume a minimal TypeScript setup. The function will be exported from `src/longestSubstring.ts`.
2. **Testing Framework**: No testing framework is specified. We'll use Node.js built-in test capabilities or suggest adding Jest/Vitest if needed. For now, we'll create tests that can run with `node --test` (Node.js native test runner).
3. **Unicode Handling**: JavaScript strings are UTF-16 encoded. Some Unicode characters (emoji, etc.) use surrogate pairs. We'll handle this by:
   - Using a Map to track character positions by their string index
   - For proper Unicode code point handling, we could iterate using `for...of` which yields code points, but for the sliding window approach, tracking indices works correctly as long as we don't split surrogate pairs
4. **Empty Input**: The function should return 0 for empty strings.
5. **Single Character**: Should return 1 for single-character strings.

## Proposed Changes

### File Structure to Create

```
src/
└── longestSubstring.ts

tests/
└── longestSubstring.test.ts
```

### Implementation Details

#### Algorithm (Sliding Window)

The sliding window approach:
1. Use a `Map` to store the last seen index of each character
2. Maintain a `start` pointer for the current window
3. Iterate through the string with an `end` pointer
4. For each character:
   - If it's been seen and its last position is within the current window, move `start` to `lastSeen[char] + 1`
   - Update the last seen position of the current character
   - Track the maximum window size

#### Time Complexity: O(n)
- Single pass through the string
- Map operations are O(1) on average

#### Space Complexity: O(min(n, character set size))
- Map stores at most min(n, charset size) entries

#### Edge Cases to Handle

1. Empty string → return 0
2. Single character → return 1
3. All identical characters (e.g., "bbbbb") → return 1
4. All unique characters → return n
5. Repeated characters at different positions
6. Unicode characters including emoji
7. Strings with spaces and special characters

#### Implementation Notes for Unicode

JavaScript strings are UTF-16. Some characters (emoji, etc.) use surrogate pairs (2 code units). The sliding window approach using string indices works correctly because:
- We never split a surrogate pair (we access by index)
- The Map keys will be the actual character values (which may be 2 code units for some chars)
- This is acceptable for the problem as stated

However, if we want to strictly handle Unicode code points, we could use `Array.from(s)` or iterate with `for...of` and track positions differently. For simplicity and performance, we'll use string indices.

### Test Strategy

Test cases to include:
1. **Basic cases**:
   - "abcabcbb" → 3 ("abc")
   - "bbbbb" → 1 ("b")
   - "pwwkew" → 3 ("wke")
   - "" → 0
2. **Edge cases**:
   - Single character: "a" → 1
   - All identical: "aaaa" → 1
   - All unique: "abcdef" → 6
3. **Unicode cases**:
   - Emoji: "👨‍👩‍👧‍👦" (family emoji) → should handle correctly
   - Mixed Unicode: "abc😀def" → should work
4. **Special characters**:
   - Spaces: "a b c a" → 3 ("b c ")
   - Special chars: "!@#$%" → 5

### Risks

1. **Unicode Surrogate Pairs**: JavaScript strings use UTF-16, and some characters (emoji with skin tones, etc.) are represented as surrogate pairs. The current implementation using string indices will work correctly because we never split a character. However, the Map keys will be the actual string values, which is fine.

2. **No package.json**: Without a `package.json`, running tests might require manual setup. We should either:
   - Create a minimal `package.json` with test scripts
   - Use Node.js native test runner (`node --test`)

3. **TypeScript Configuration**: No `tsconfig.json` exists. We may need to create one or assume the environment has proper TypeScript setup.

4. **Testing Framework**: The issue mentions unit tests but doesn't specify a framework. We'll use Node.js native test runner for simplicity, or suggest Jest if needed.

### Unresolved Questions

1. **Should we create a `package.json`?**
   - Currently no dependencies are listed in the requirements
   - Creating one would allow proper TypeScript compilation and test running
   - Recommendation: Create minimal `package.json` with TypeScript and test scripts

2. **Testing Framework Choice**:
   - Node.js native test runner (`node --test`) is built-in but less feature-rich
   - Jest or Vitest would be more standard for TypeScript projects
   - Recommendation: Use Node.js native tests for simplicity, or add Jest if the project expects it

3. **TypeScript Configuration**:
   - No `tsconfig.json` exists
   - Need to determine if we should create one with proper settings
   - Recommendation: Create minimal `tsconfig.json` for TypeScript compilation

4. **README Update**:
   - Issue mentions updating README only if necessary
   - Current README is minimal
   - Recommendation: Add a section about the longest substring function if it's meant to be part of a public API

5. **Export Pattern**:
   - The function should be exported from `src/longestSubstring.ts`
   - Should we also create an index file or export directly?
   - Recommendation: Export directly from the module, no index needed for now

## Implementation Plan

1. Create `src/` directory
2. Create `src/longestSubstring.ts` with the implementation
3. Create `tests/` directory
4. Create `tests/longestSubstring.test.ts` with comprehensive tests
5. Optionally create `package.json` and `tsconfig.json` for proper project setup

## Code Structure

### src/longestSubstring.ts

```typescript
export function lengthOfLongestSubstring(s: string): number {
  // Implementation here
}
```

### tests/longestSubstring.test.ts

```typescript
import { lengthOfLongestSubstring } from '../src/longestSubstring';

// Test cases here
```
