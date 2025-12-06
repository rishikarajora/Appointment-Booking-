const { countPartitionsOptimized } = require('./partitionArray');

/**
 * Advanced test cases for the partition problem
 */
function runAdvancedTests() {
    console.log("=".repeat(60));
    console.log("ADVANCED TEST CASES");
    console.log("=".repeat(60) + "\n");
    
    const tests = [
        {
            name: "Strictly increasing sequence with k=1",
            nums: [1, 2, 3, 4, 5],
            k: 1,
            expected: 3,
            explanation: "Only adjacent pairs can be grouped"
        },
        {
            name: "Strictly decreasing sequence with k=2",
            nums: [10, 8, 6, 4, 2],
            k: 2,
            expected: 3,
            explanation: "Adjacent pairs with diff=2 can be grouped"
        },
        {
            name: "All elements identical",
            nums: [7, 7, 7, 7, 7],
            k: 0,
            expected: 16,
            explanation: "2^4 = 16 ways (any partition works)"
        },
        {
            name: "Two distinct values alternating",
            nums: [1, 5, 1, 5, 1],
            k: 4,
            expected: 8,
            explanation: "All segments with diff=4 are valid"
        },
        {
            name: "Large differences, small k",
            nums: [1, 100, 200, 300],
            k: 5,
            expected: 1,
            explanation: "Only single-element segments valid"
        },
        {
            name: "Mountain pattern",
            nums: [1, 3, 5, 3, 1],
            k: 2,
            expected: 3,
            explanation: "Limited grouping due to k=2"
        },
        {
            name: "Minimum array size",
            nums: [5, 10],
            k: 4,
            expected: 1,
            explanation: "diff=5 > k=4, only [[5],[10]]"
        },
        {
            name: "Minimum array size with valid segment",
            nums: [5, 8],
            k: 5,
            expected: 2,
            explanation: "diff=3 ≤ k=5, [[5],[8]] and [[5,8]]"
        },
        {
            name: "Plateau pattern",
            nums: [1, 1, 5, 5, 5, 9, 9],
            k: 0,
            expected: 4,
            explanation: "Only identical consecutive elements group"
        },
        {
            name: "Large k (all valid)",
            nums: [1, 2, 3, 4],
            k: 1000000000,
            expected: 8,
            explanation: "2^3 = 8 ways (all partitions valid)"
        }
    ];
    
    let passed = 0;
    let failed = 0;
    
    tests.forEach((test, index) => {
        console.log(`Test ${index + 1}: ${test.name}`);
        console.log(`Input: nums = [${test.nums}], k = ${test.k}`);
        
        const startTime = Date.now();
        const result = countPartitionsOptimized(test.nums, test.k);
        const endTime = Date.now();
        
        const status = result === test.expected ? '✅ PASS' : '❌ FAIL';
        
        console.log(`Output: ${result}`);
        console.log(`Expected: ${test.expected}`);
        console.log(`Status: ${status}`);
        console.log(`Time: ${endTime - startTime}ms`);
        console.log(`Explanation: ${test.explanation}`);
        
        if (result === test.expected) {
            passed++;
        } else {
            failed++;
        }
        
        console.log("-".repeat(60) + "\n");
    });
    
    console.log("=".repeat(60));
    console.log(`SUMMARY: ${passed} passed, ${failed} failed out of ${tests.length} tests`);
    console.log("=".repeat(60));
}

/**
 * Performance test with larger arrays
 */
function runPerformanceTests() {
    console.log("\n" + "=".repeat(60));
    console.log("PERFORMANCE TESTS");
    console.log("=".repeat(60) + "\n");
    
    const sizes = [10, 50, 100, 500];
    
    sizes.forEach(size => {
        // Generate array with values 1 to size
        const nums = Array.from({ length: size }, (_, i) => i + 1);
        const k = Math.floor(size / 2);
        
        console.log(`Array size: ${size}, k = ${k}`);
        
        const startTime = Date.now();
        const result = countPartitionsOptimized(nums, k);
        const endTime = Date.now();
        
        console.log(`Result: ${result}`);
        console.log(`Time: ${endTime - startTime}ms`);
        console.log("-".repeat(60) + "\n");
    });
}

/**
 * Edge case tests
 */
function runEdgeCaseTests() {
    console.log("=".repeat(60));
    console.log("EDGE CASE TESTS");
    console.log("=".repeat(60) + "\n");
    
    const edgeCases = [
        {
            name: "k = 0, all different",
            nums: [1, 2, 3, 4],
            k: 0,
            expected: 1,
            explanation: "Only single-element segments"
        },
        {
            name: "k = 0, some duplicates",
            nums: [1, 1, 2, 2, 3],
            k: 0,
            expected: 4,
            explanation: "Can group consecutive duplicates"
        },
        {
            name: "Very large values",
            nums: [1000000000, 999999999, 1000000000],
            k: 1,
            expected: 2,
            explanation: "Large values with small k"
        },
        {
            name: "Single pair equal",
            nums: [5, 5],
            k: 0,
            expected: 2,
            explanation: "[[5],[5]] and [[5,5]]"
        },
        {
            name: "Single pair different",
            nums: [1, 2],
            k: 0,
            expected: 1,
            explanation: "Only [[1],[2]]"
        }
    ];
    
    edgeCases.forEach((test, index) => {
        console.log(`Edge Case ${index + 1}: ${test.name}`);
        console.log(`Input: nums = [${test.nums}], k = ${test.k}`);
        
        const result = countPartitionsOptimized(test.nums, test.k);
        const status = result === test.expected ? '✅ PASS' : '❌ FAIL';
        
        console.log(`Output: ${result}`);
        console.log(`Expected: ${test.expected}`);
        console.log(`Status: ${status}`);
        console.log(`Explanation: ${test.explanation}`);
        console.log("-".repeat(60) + "\n");
    });
}

// Run all test suites
if (require.main === module) {
    runAdvancedTests();
    runEdgeCaseTests();
    runPerformanceTests();
}

module.exports = {
    runAdvancedTests,
    runPerformanceTests,
    runEdgeCaseTests
};
