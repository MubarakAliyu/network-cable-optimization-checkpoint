class DisjointSet {
  constructor(vertices) {
    this.parent = {};
    this.rank = {};

    vertices.forEach(v => {
      this.parent[v] = v;
      this.rank[v] = 0;
    });
  }

  find(node) {
    if (this.parent[node] !== node) {
      this.parent[node] = this.find(this.parent[node]);
    }
    return this.parent[node];
  }

  union(x, y) {
    let rootX = this.find(x);
    let rootY = this.find(y);

    if (rootX === rootY) return false;

    if (this.rank[rootX] < this.rank[rootY]) {
      this.parent[rootX] = rootY;
    } else if (this.rank[rootX] > this.rank[rootY]) {
      this.parent[rootY] = rootX;
    } else {
      this.parent[rootY] = rootX;
      this.rank[rootX]++;
    }

    return true;
  }
}

function kruskal(vertices, edges) {
  edges.sort((a, b) => a.weight - b.weight);

  const ds = new DisjointSet(vertices);
  const mst = [];
  let totalCost = 0;

  for (const edge of edges) {
    if (ds.union(edge.from, edge.to)) {
      mst.push(edge);
      totalCost += edge.weight;
    }
  }

  return { mst, totalCost };
}

// Sample Network
const vertices = ["A", "B", "C", "D", "E"];

const edges = [
  { from: "A", to: "B", weight: 4 },
  { from: "A", to: "C", weight: 2 },
  { from: "B", to: "C", weight: 1 },
  { from: "B", to: "D", weight: 5 },
  { from: "C", to: "D", weight: 8 },
  { from: "C", to: "E", weight: 10 },
  { from: "D", to: "E", weight: 2 }
];

const result = kruskal(vertices, edges);

console.log("Selected Connections:");
console.table(result.mst);

console.log("Total Network Cost:", result.totalCost);