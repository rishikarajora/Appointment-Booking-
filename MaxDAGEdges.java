import java.util.*;

public class MaxDAGEdges {
    
    /**
     * Find the maximum number of additional edges that can be added to a DAG
     * without forming cycles.
     * 
     * Approach:
     * 1. Perform topological sort to get a valid ordering of vertices
     * 2. Count existing edges that follow this topological order
     * 3. Maximum possible edges in a DAG = V*(V-1)/2 (complete ordering)
     * 4. Additional edges = Max possible - Current edges
     * 
     * Time Complexity: O(V + E)
     * Space Complexity: O(V + E)
     */
    public static int maxAdditionalEdges(int V, int E, int[][] edges) {
        // Build adjacency list
        List<List<Integer>> adj = new ArrayList<>();
        int[] indegree = new int[V];
        
        for (int i = 0; i < V; i++) {
            adj.add(new ArrayList<>());
        }
        
        // Add all edges to adjacency list
        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            adj.get(u).add(v);
            indegree[v]++;
        }
        
        // Perform topological sort using Kahn's algorithm
        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < V; i++) {
            if (indegree[i] == 0) {
                queue.offer(i);
            }
        }
        
        List<Integer> topoOrder = new ArrayList<>();
        while (!queue.isEmpty()) {
            int node = queue.poll();
            topoOrder.add(node);
            
            for (int neighbor : adj.get(node)) {
                indegree[neighbor]--;
                if (indegree[neighbor] == 0) {
                    queue.offer(neighbor);
                }
            }
        }
        
        // If topological sort doesn't include all vertices, graph has a cycle
        if (topoOrder.size() != V) {
            return -1; // Invalid DAG
        }
        
        // Create position map for topological order
        int[] position = new int[V];
        for (int i = 0; i < V; i++) {
            position[topoOrder.get(i)] = i;
        }
        
        // Count valid edges that can exist based on topological order
        // An edge u->v is valid if position[u] < position[v]
        Set<String> existingEdges = new HashSet<>();
        for (int[] edge : edges) {
            existingEdges.add(edge[0] + "->" + edge[1]);
        }
        
        // Maximum edges possible in a DAG with V vertices
        // For each pair (i, j) where i comes before j in topo order, we can have edge i->j
        int maxPossibleEdges = (V * (V - 1)) / 2;
        
        // Additional edges = max possible - current edges
        return maxPossibleEdges - E;
    }
    
    public static void main(String[] args) {
        // Test Case 1
        int V1 = 3, E1 = 2;
        int[][] edges1 = {{0, 1}, {1, 2}};
        System.out.println("Test Case 1:");
        System.out.println("Input: V = " + V1 + ", E = " + E1);
        System.out.println("Edges: " + Arrays.deepToString(edges1));
        System.out.println("Output: " + maxAdditionalEdges(V1, E1, edges1));
        System.out.println("Expected: 1");
        System.out.println();
        
        // Test Case 2
        int V2 = 4, E2 = 4;
        int[][] edges2 = {{0, 1}, {0, 2}, {1, 2}, {2, 3}};
        System.out.println("Test Case 2:");
        System.out.println("Input: V = " + V2 + ", E = " + E2);
        System.out.println("Edges: " + Arrays.deepToString(edges2));
        System.out.println("Output: " + maxAdditionalEdges(V2, E2, edges2));
        System.out.println("Expected: 2");
        System.out.println();
        
        // Test Case 3: Single vertex
        int V3 = 1, E3 = 0;
        int[][] edges3 = {};
        System.out.println("Test Case 3:");
        System.out.println("Input: V = " + V3 + ", E = " + E3);
        System.out.println("Output: " + maxAdditionalEdges(V3, E3, edges3));
        System.out.println("Expected: 0");
        System.out.println();
        
        // Test Case 4: Complete DAG
        int V4 = 3, E4 = 3;
        int[][] edges4 = {{0, 1}, {0, 2}, {1, 2}};
        System.out.println("Test Case 4:");
        System.out.println("Input: V = " + V4 + ", E = " + E4);
        System.out.println("Edges: " + Arrays.deepToString(edges4));
        System.out.println("Output: " + maxAdditionalEdges(V4, E4, edges4));
        System.out.println("Expected: 0 (already complete DAG)");
    }
}
