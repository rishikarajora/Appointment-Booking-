# Array Partition Problem Solution

## 📋 Problem Description

Given an integer array `nums` and an integer `k`, partition the array into one or more non-empty contiguous segments such that in each segment, the difference between its maximum and minimum elements is at most `k`.

Return the total number of ways to partition `nums` under this condition, modulo 10^9 + 7.

## 🚀 Quick Start

### Run Tests Directly

```bash
node partitionArray.js
```

This will run all test cases and display results.

### Use as a Module

```javascript
const { countPartitionsOptimized } = require('./partitionArray');

const nums = [9, 4, 1, 3, 7];
const k = 4;
const result = countPartitionsOptimized(nums, k);
console.log(result); // Output: 6
```

### Test via API

1. Start the Express server:
```bash
npm start
```

2. Send a POST request to `/partition`:
```bash
curl -X POST http://localhost:3000/partition \
  -H "Content-Type: application/json" \
  -d '{"nums": [9, 4, 1, 3, 7], "k": 4}'
```

Or use the `requests.http` file with REST Client extension in VS Code.

## 📊 Examples

### Example 1
```javascript
Input: nums = [9, 4, 1, 3, 7], k = 4
Output: 6

Valid partitions:
1. [[9], [4], [1], [3], [7]]
2. [[9], [4], [1], [3, 7]]
3. [[9], [4], [1, 3], [7]]
4. [[9], [4, 1], [3], [7]]
5. [[9], [4, 1], [3, 7]]
6. [[9], [4, 1, 3], [7]]
```

### Example 2
```javascript
Input: nums = [3, 3, 4], k = 0
Output: 2

Valid partitions:
1. [[3], [3], [4]]
2. [[3, 3], [4]]
```

## 🧮 Algorithm

### Dynamic Programming Approach

- **State**: `dp[i]` = number of ways to partition `nums[0...i-1]`
- **Base Case**: `dp[0] = 1` (empty array)
- **Transition**: For each position `i`, try all valid segments ending at `i-1`
- **Validation**: A segment is valid if `max - min ≤ k`

### Complexity Analysis

- **Time Complexity**: O(n²) where n is the length of nums
  - For each position, we check all previous positions
  - Min/max tracking is done incrementally
  
- **Space Complexity**: O(n) for the DP array

## 🧪 Test Results

```
✅ Test 1: nums = [9,4,1,3,7], k = 4 → Output: 6 (Expected: 6)
✅ Test 2: nums = [3,3,4], k = 0 → Output: 2 (Expected: 2)
✅ Test 3: nums = [5,5,5,5], k = 0 → Output: 8 (Expected: 8)
✅ Test 4: nums = [1,2,3], k = 1000 → Output: 4 (Expected: 4)
✅ Test 5: nums = [1,10], k = 5 → Output: 1 (Expected: 1)
```

## 📁 Files

- `partitionArray.js` - Main solution with test cases
- `SOLUTION_EXPLANATION.md` - Detailed algorithm explanation
- `PARTITION_README.md` - This file
- `app.js` - Express server with `/partition` endpoint
- `requests.http` - HTTP request examples

## 🔧 API Endpoint

### POST /partition

**Request Body:**
```json
{
  "nums": [9, 4, 1, 3, 7],
  "k": 4
}
```

**Response:**
```json
{
  "nums": [9, 4, 1, 3, 7],
  "k": 4,
  "result": 6,
  "description": "Number of valid partitions: 6"
}
```

**Error Response (400):**
```json
{
  "error": "nums must be an array with at least 2 elements"
}
```

## 🎯 Key Features

- ✅ Efficient O(n²) dynamic programming solution
- ✅ Handles modulo arithmetic (10^9 + 7)
- ✅ Comprehensive test suite
- ✅ REST API endpoint for easy testing
- ✅ Input validation and error handling
- ✅ Detailed documentation and examples

## 📝 Constraints

- 2 ≤ nums.length ≤ 5 × 10^4
- 1 ≤ nums[i] ≤ 10^9
- 0 ≤ k ≤ 10^9

## 💡 Algorithm Insights

1. **Greedy Observation**: Once a segment becomes invalid (max - min > k), extending it further will never make it valid again.

2. **Optimal Substructure**: The number of ways to partition up to position `i` depends on the number of ways to partition up to all valid starting positions.

3. **Incremental Min/Max**: By tracking min and max as we expand segments backwards, we avoid redundant calculations.

## 🤝 Contributing

Feel free to add more test cases or optimize the solution further!
