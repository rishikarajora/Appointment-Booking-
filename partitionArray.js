/**
 * Count the number of ways to partition an array such that in each segment,
 * the difference between max and min elements is at most k.
 * 
 * @param {number[]} nums - The input array
 * @param {number} k - Maximum allowed difference between max and min in each segment
 * @return {number} - Number of valid partitions modulo 10^9 + 7
 */
function countPartitions(nums, k) {
    const MOD = 1000000007;
    const n = nums.length;
    
    // dp[i] represents the number of ways to partition nums[0...i-1]
    const dp = new Array(n + 1).fill(0);
    dp[0] = 1; // Base case: empty array has 1 way (no partition needed)
    
    // For each position i, we try to form a segment ending at i
    for (let i = 1; i <= n; i++) {
        // Try all possible starting positions j for a segment ending at i-1
        for (let j = i - 1; j >= 0; j--) {
            // Check if segment [j, i-1] is valid (max - min <= k)
            let min = nums[j];
            let max = nums[j];
            
            // Find min and max in the segment [j, i-1]
            for (let idx = j; idx < i; idx++) {
                min = Math.min(min, nums[idx]);
                max = Math.max(max, nums[idx]);
            }
            
            // If this segment is valid, add the number of ways to partition [0, j-1]
            if (max - min <= k) {
                dp[i] = (dp[i] + dp[j]) % MOD;
            } else {
                // If current segment is invalid, no point checking longer segments
                // (adding more elements will only increase the range)
                break;
            }
        }
    }
    
    return dp[n];
}

/**
 * Optimized version using sliding window to track min/max efficiently
 */
function countPartitionsOptimized(nums, k) {
    const MOD = 1000000007;
    const n = nums.length;
    
    // dp[i] represents the number of ways to partition nums[0...i-1]
    const dp = new Array(n + 1).fill(0);
    dp[0] = 1; // Base case
    
    for (let i = 1; i <= n; i++) {
        // For each ending position i, find all valid starting positions
        let minVal = nums[i - 1];
        let maxVal = nums[i - 1];
        
        // Expand the segment backwards from position i-1
        for (let j = i - 1; j >= 0; j--) {
            minVal = Math.min(minVal, nums[j]);
            maxVal = Math.max(maxVal, nums[j]);
            
            // If segment [j, i-1] is valid
            if (maxVal - minVal <= k) {
                dp[i] = (dp[i] + dp[j]) % MOD;
            } else {
                // Once invalid, all longer segments will also be invalid
                break;
            }
        }
    }
    
    return dp[n];
}

// Test cases
function runTests() {
    console.log("Running test cases...\n");
    
    // Test case 1
    const nums1 = [9, 4, 1, 3, 7];
    const k1 = 4;
    const result1 = countPartitionsOptimized(nums1, k1);
    console.log(`Test 1:`);
    console.log(`Input: nums = [${nums1}], k = ${k1}`);
    console.log(`Output: ${result1}`);
    console.log(`Expected: 6`);
    console.log(`Status: ${result1 === 6 ? '✅ PASS' : '❌ FAIL'}\n`);
    
    // Test case 2
    const nums2 = [3, 3, 4];
    const k2 = 0;
    const result2 = countPartitionsOptimized(nums2, k2);
    console.log(`Test 2:`);
    console.log(`Input: nums = [${nums2}], k = ${k2}`);
    console.log(`Output: ${result2}`);
    console.log(`Expected: 2`);
    console.log(`Status: ${result2 === 2 ? '✅ PASS' : '❌ FAIL'}\n`);
    
    // Test case 3: All elements same
    const nums3 = [5, 5, 5, 5];
    const k3 = 0;
    const result3 = countPartitionsOptimized(nums3, k3);
    console.log(`Test 3 (All same elements):`);
    console.log(`Input: nums = [${nums3}], k = ${k3}`);
    console.log(`Output: ${result3}`);
    console.log(`Expected: 8 (2^3 ways to partition 4 elements)`);
    console.log(`Status: ${result3 === 8 ? '✅ PASS' : '❌ FAIL'}\n`);
    
    // Test case 4: Large k (all partitions valid)
    const nums4 = [1, 2, 3];
    const k4 = 1000;
    const result4 = countPartitionsOptimized(nums4, k4);
    console.log(`Test 4 (Large k):`);
    console.log(`Input: nums = [${nums4}], k = ${k4}`);
    console.log(`Output: ${result4}`);
    console.log(`Expected: 4 (2^2 ways to partition 3 elements)`);
    console.log(`Status: ${result4 === 4 ? '✅ PASS' : '❌ FAIL'}\n`);
    
    // Test case 5: Minimum array
    const nums5 = [1, 10];
    const k5 = 5;
    const result5 = countPartitionsOptimized(nums5, k5);
    console.log(`Test 5 (Minimum array):`);
    console.log(`Input: nums = [${nums5}], k = ${k5}`);
    console.log(`Output: ${result5}`);
    console.log(`Expected: 1 (only [[1], [10]])`);
    console.log(`Status: ${result5 === 1 ? '✅ PASS' : '❌ FAIL'}\n`);
}

// Export functions
module.exports = {
    countPartitions,
    countPartitionsOptimized,
    runTests
};

// Run tests if this file is executed directly
if (require.main === module) {
    runTests();
}
