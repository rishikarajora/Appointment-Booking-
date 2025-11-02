/**
 * Find the maximum number of additional edges that can be added to a DAG
 * without forming cycles.
 * 
 * Approach:
 * 1. Perform topological sort to get a valid ordering of vertices
 * 2. In a DAG with V vertices, maximum possible edges = V*(V-1)/2
 * 3. Additional edges = Max possible - Current edges
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V + E)
 * 
 * @param {number} V - Number of vertices
 * @param {number} E - Number of edges
 * @param {number[][]} edges - Array of directed edges [u, v]
 * @returns {number} Maximum number of additional edges
 */
function maxAdditionalEdges(V, E, edges) {
    // Build adjacency list and indegree array
    const adj = Array.from({ length: V }, () => []);
    const indegree = Array(V).fill(0);
    
    // Add all edges to adjacency list
    for (const [u, v] of edges) {
        adj[u].push(v);
        indegree[v]++;
    }
    
    // Perform topological sort using Kahn's algorithm
    const queue = [];
    for (let i = 0; i < V; i++) {
        if (indegree[i] === 0) {
            queue.push(i);
        }
    }
    
    const topoOrder = [];
    while (queue.length > 0) {
        const node = queue.shift();
        topoOrder.push(node);
        
        for (const neighbor of adj[node]) {
            indegree[neighbor]--;
            if (indegree[neighbor] === 0) {
                queue.push(neighbor);
            }
        }
    }
    
    // If topological sort doesn't include all vertices, graph has a cycle
    if (topoOrder.length !== V) {
        return -1; // Invalid DAG
    }
    
    // Maximum edges possible in a DAG with V vertices
    // For a complete DAG (total ordering), we can have V*(V-1)/2 edges
    const maxPossibleEdges = (V * (V - 1)) / 2;
    
    // Additional edges = max possible - current edges
    return maxPossibleEdges - E;
}

// Test cases
console.log("Test Case 1:");
const V1 = 3, E1 = 2;
const edges1 = [[0, 1], [1, 2]];
console.log(`Input: V = ${V1}, E = ${E1}`);
console.log(`Edges: ${JSON.stringify(edges1)}`);
console.log(`Output: ${maxAdditionalEdges(V1, E1, edges1)}`);
console.log("Expected: 1");
console.log();

console.log("Test Case 2:");
const V2 = 4, E2 = 4;
const edges2 = [[0, 1], [0, 2], [1, 2], [2, 3]];
console.log(`Input: V = ${V2}, E = ${E2}`);
console.log(`Edges: ${JSON.stringify(edges2)}`);
console.log(`Output: ${maxAdditionalEdges(V2, E2, edges2)}`);
console.log("Expected: 2");
console.log();

console.log("Test Case 3: Single vertex");
const V3 = 1, E3 = 0;
const edges3 = [];
console.log(`Input: V = ${V3}, E = ${E3}`);
console.log(`Output: ${maxAdditionalEdges(V3, E3, edges3)}`);
console.log("Expected: 0");
console.log();

console.log("Test Case 4: Complete DAG");
const V4 = 3, E4 = 3;
const edges4 = [[0, 1], [0, 2], [1, 2]];
console.log(`Input: V = ${V4}, E = ${E4}`);
console.log(`Edges: ${JSON.stringify(edges4)}`);
console.log(`Output: ${maxAdditionalEdges(V4, E4, edges4)}`);
console.log("Expected: 0 (already complete DAG)");
console.log();

console.log("Test Case 5: Disconnected components");
const V5 = 4, E5 = 2;
const edges5 = [[0, 1], [2, 3]];
console.log(`Input: V = ${V5}, E = ${E5}`);
console.log(`Edges: ${JSON.stringify(edges5)}`);
console.log(`Output: ${maxAdditionalEdges(V5, E5, edges5)}`);
console.log("Expected: 4 (can add 0->2, 0->3, 1->2, 1->3)");

module.exports = { maxAdditionalEdges };
