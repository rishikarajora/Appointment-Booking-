const { countPartitionsOptimized } = require('./partitionArray');

/**
 * Visualizes the DP process for a given input
 */
function visualizePartitioning(nums, k) {
    const MOD = 1000000007;
    const n = nums.length;
    
    console.log("=".repeat(70));
    console.log(`VISUALIZING: nums = [${nums}], k = ${k}`);
    console.log("=".repeat(70));
    console.log();
    
    // dp[i] represents the number of ways to partition nums[0...i-1]
    const dp = new Array(n + 1).fill(0);
    dp[0] = 1;
    
    console.log("DP Array Initialization:");
    console.log(`dp[0] = 1 (base case: empty array has 1 way)\n`);
    
    // For each position i, we try to form a segment ending at i
    for (let i = 1; i <= n; i++) {
        console.log(`\n${"─".repeat(70)}`);
        console.log(`Position ${i} (processing element nums[${i-1}] = ${nums[i-1]}):`);
        console.log(`${"─".repeat(70)}`);
        
        let minVal = nums[i - 1];
        let maxVal = nums[i - 1];
        
        // Expand the segment backwards from position i-1
        for (let j = i - 1; j >= 0; j--) {
            minVal = Math.min(minVal, nums[j]);
            maxVal = Math.max(maxVal, nums[j]);
            
            const diff = maxVal - minVal;
            const segment = nums.slice(j, i);
            const isValid = diff <= k;
            
            console.log(`  Segment [${j}..${i-1}]: [${segment}]`);
            console.log(`    Min: ${minVal}, Max: ${maxVal}, Diff: ${diff}`);
            console.log(`    Valid: ${isValid ? '✓' : '✗'} (${diff} ${isValid ? '≤' : '>'} ${k})`);
            
            if (isValid) {
                const oldDp = dp[i];
                dp[i] = (dp[i] + dp[j]) % MOD;
                console.log(`    dp[${i}] += dp[${j}] = ${oldDp} + ${dp[j]} = ${dp[i]}`);
            } else {
                console.log(`    Breaking (longer segments will also be invalid)`);
                break;
            }
        }
        
        console.log(`\n  Final: dp[${i}] = ${dp[i]}`);
    }
    
    console.log("\n" + "=".repeat(70));
    console.log("DP Array Final State:");
    console.log("=".repeat(70));
    for (let i = 0; i <= n; i++) {
        console.log(`dp[${i}] = ${dp[i]} (ways to partition nums[0..${i-1}])`);
    }
    
    console.log("\n" + "=".repeat(70));
    console.log(`RESULT: ${dp[n]} valid partitions`);
    console.log("=".repeat(70));
    
    return dp[n];
}

/**
 * Shows all valid partitions for small inputs
 */
function showAllPartitions(nums, k) {
    console.log("\n" + "=".repeat(70));
    console.log("FINDING ALL VALID PARTITIONS");
    console.log("=".repeat(70));
    console.log(`Input: nums = [${nums}], k = ${k}\n`);
    
    const n = nums.length;
    const partitions = [];
    
    // Generate all possible partitions using bit manipulation
    // For n elements, there are n-1 positions where we can split
    // Each split position can be "on" or "off" (2^(n-1) possibilities)
    const totalPartitions = Math.pow(2, n - 1);
    
    for (let mask = 0; mask < totalPartitions; mask++) {
        const partition = [];
        let segment = [nums[0]];
        
        for (let i = 1; i < n; i++) {
            // Check if bit i-1 is set (split before position i)
            if (mask & (1 << (i - 1))) {
                partition.push([...segment]);
                segment = [nums[i]];
            } else {
                segment.push(nums[i]);
            }
        }
        partition.push([...segment]);
        
        // Check if this partition is valid
        let valid = true;
        for (const seg of partition) {
            const min = Math.min(...seg);
            const max = Math.max(...seg);
            if (max - min > k) {
                valid = false;
                break;
            }
        }
        
        if (valid) {
            partitions.push(partition);
        }
    }
    
    console.log(`Found ${partitions.length} valid partitions:\n`);
    partitions.forEach((partition, index) => {
        const formatted = partition.map(seg => `[${seg}]`).join(', ');
        console.log(`${index + 1}. [${formatted}]`);
        
        // Show why each segment is valid
        partition.forEach((seg, segIdx) => {
            const min = Math.min(...seg);
            const max = Math.max(...seg);
            const diff = max - min;
            console.log(`   Segment ${segIdx + 1}: [${seg}] → min=${min}, max=${max}, diff=${diff} ≤ ${k} ✓`);
        });
        console.log();
    });
    
    return partitions.length;
}

// Example usage
if (require.main === module) {
    // Example 1: Detailed visualization
    console.log("\n");
    visualizePartitioning([9, 4, 1, 3, 7], 4);
    
    console.log("\n\n");
    
    // Example 2: Show all partitions for small input
    showAllPartitions([9, 4, 1, 3, 7], 4);
    
    console.log("\n\n");
    
    // Example 3: Another visualization
    visualizePartitioning([3, 3, 4], 0);
    
    console.log("\n\n");
    
    // Example 4: Show all partitions
    showAllPartitions([3, 3, 4], 0);
}

module.exports = {
    visualizePartitioning,
    showAllPartitions
};
