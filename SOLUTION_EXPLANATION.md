# Array Partition Problem - Solution Explanation

## Problem Summary

Given an integer array `nums` and an integer `k`, partition the array into contiguous segments where each segment's maximum minus minimum is at most `k`. Count all valid partitioning ways modulo 10^9 + 7.

## Solution Approach

### Dynamic Programming Strategy

**Key Insight**: Use DP where `dp[i]` represents the number of ways to partition `nums[0...i-1]`.

### Algorithm Steps

1. **Initialization**: 
   - Create `dp` array of size `n+1`
   - Set `dp[0] = 1` (base case: empty array has one way)

2. **DP Transition**:
   - For each position `i` (1 to n):
     - Try all possible segment endings at position `i-1`
     - For each starting position `j` (from `i-1` down to 0):
       - Calculate min and max in segment `[j, i-1]`
       - If `max - min <= k`, add `dp[j]` to `dp[i]`
       - If invalid, break (longer segments will also be invalid)

3. **Result**: Return `dp[n]`

### Time Complexity

- **Worst Case**: O(n³) - for each position, we check all previous positions and scan the segment
- **Optimized**: O(n²) - by tracking min/max incrementally as we expand backwards

### Space Complexity

- O(n) for the DP array

## Code Walkthrough

### Example 1: nums = [9,4,1,3,7], k = 4

```
Position 0: dp[0] = 1 (base case)

Position 1 (element 9):
  - Segment [9]: max=9, min=9, diff=0 ≤ 4 ✓
  - dp[1] += dp[0] = 1

Position 2 (element 4):
  - Segment [4]: max=4, min=4, diff=0 ≤ 4 ✓
    dp[2] += dp[1] = 1
  - Segment [9,4]: max=9, min=4, diff=5 > 4 ✗ (break)
  - dp[2] = 1

Position 3 (element 1):
  - Segment [1]: max=1, min=1, diff=0 ≤ 4 ✓
    dp[3] += dp[2] = 1
  - Segment [4,1]: max=4, min=1, diff=3 ≤ 4 ✓
    dp[3] += dp[1] = 1 + 1 = 2
  - Segment [9,4,1]: max=9, min=1, diff=8 > 4 ✗ (break)
  - dp[3] = 2

Position 4 (element 3):
  - Segment [3]: max=3, min=3, diff=0 ≤ 4 ✓
    dp[4] += dp[3] = 2
  - Segment [1,3]: max=3, min=1, diff=2 ≤ 4 ✓
    dp[4] += dp[2] = 2 + 1 = 3
  - Segment [4,1,3]: max=4, min=1, diff=3 ≤ 4 ✓
    dp[4] += dp[1] = 3 + 1 = 4
  - Segment [9,4,1,3]: max=9, min=1, diff=8 > 4 ✗ (break)
  - dp[4] = 4

Position 5 (element 7):
  - Segment [7]: max=7, min=7, diff=0 ≤ 4 ✓
    dp[5] += dp[4] = 4
  - Segment [3,7]: max=7, min=3, diff=4 ≤ 4 ✓
    dp[5] += dp[3] = 4 + 2 = 6
  - Segment [1,3,7]: max=7, min=1, diff=6 > 4 ✗ (break)
  - dp[5] = 6

Result: 6
```

### The 6 Valid Partitions:

1. `[[9], [4], [1], [3], [7]]`
2. `[[9], [4], [1], [3, 7]]` - (3,7): diff = 4 ≤ 4 ✓
3. `[[9], [4], [1, 3], [7]]` - (1,3): diff = 2 ≤ 4 ✓
4. `[[9], [4, 1], [3], [7]]` - (4,1): diff = 3 ≤ 4 ✓
5. `[[9], [4, 1], [3, 7]]` - (4,1): diff = 3, (3,7): diff = 4 ✓
6. `[[9], [4, 1, 3], [7]]` - (4,1,3): diff = 3 ≤ 4 ✓

## Optimization Notes

The optimized version tracks min/max incrementally:
- Instead of recalculating min/max for each segment from scratch
- We update min/max as we expand the segment backwards
- This reduces redundant comparisons

## Edge Cases Handled

1. **All elements same**: When k=0 and all elements equal, all partitions valid
2. **Large k**: When k is very large, all segments valid (2^(n-1) partitions)
3. **Small k**: When k=0, only identical consecutive elements can be grouped
4. **Minimum array size**: Works correctly for n=2

## Modulo Operation

All additions use `(dp[i] + dp[j]) % MOD` to prevent integer overflow for large results.
