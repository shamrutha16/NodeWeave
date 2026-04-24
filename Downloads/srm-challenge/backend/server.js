const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// TREE BUILDER & CYCLE DETECTOR
class HierarchyProcessor {
  constructor() {
    this.reset();
  }

  reset() {
    this.validEdges = new Map();
    this.seenEdges = new Set();
    this.invalidEntries = [];
    this.duplicateEdges = [];
    this.nodes = new Map();
    this.hasParent = new Set();
  }

  isValidEdge(entry) {
    const trimmed = entry.trim();
    if (trimmed === '') return false;
    const pattern = /^[A-Z]->[A-Z]$/;
    return pattern.test(trimmed);
  }

  processData(dataArray) {
    this.reset();
    const edgeList = [];

    for (const entry of dataArray) {
      if (!this.isValidEdge(entry)) {
        if (entry.trim() !== '') this.invalidEntries.push(entry);
        continue;
      }

      const trimmed = entry.trim();
      if (this.seenEdges.has(trimmed)) {
        this.duplicateEdges.push(trimmed);
        continue;
      }

      this.seenEdges.add(trimmed);
      const [parent, child] = trimmed.split('->');
      
      if (!this.validEdges.has(parent)) {
        this.validEdges.set(parent, []);
      }
      this.validEdges.get(parent).push(child);
      
      edgeList.push({ parent, child });
      this.hasParent.add(child);
    }

    return edgeList;
  }

  findRoots(edgeList) {
    const allParents = new Set(this.validEdges.keys());
    const roots = [];

    for (const parent of allParents) {
      if (!this.hasParent.has(parent)) {
        roots.push(parent);
      }
    }

    return roots.length > 0 ? roots : Array.from(allParents).sort();
  }

  hasCycleDFS(node, visited, recursionStack) {
    visited.add(node);
    recursionStack.add(node);

    const neighbors = this.validEdges.get(node) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (this.hasCycleDFS(neighbor, visited, recursionStack)) {
          return true;
        }
      } else if (recursionStack.has(neighbor)) {
        return true;
      }
    }

    recursionStack.delete(node);
    return false;
  }

  hasCycle(component) {
    const visited = new Set();
    const recursionStack = new Set();

    for (const node of component) {
      if (!visited.has(node)) {
        if (this.hasCycleDFS(node, visited, recursionStack)) {
          return true;
        }
      }
    }
    return false;
  }

  buildTree(root, visited) {
    visited.add(root);
    const tree = {};
    const neighbors = this.validEdges.get(root) || [];

    for (const child of neighbors) {
      if (!visited.has(child)) {
        tree[child] = this.buildTree(child, visited);
      }
    }

    return tree;
  }

  calculateDepth(node) {
    const neighbors = this.validEdges.get(node) || [];
    if (neighbors.length === 0) return 1;

    let maxDepth = 0;
    for (const child of neighbors) {
      maxDepth = Math.max(maxDepth, this.calculateDepth(child));
    }
    return maxDepth + 1;
  }

  getComponent(startNode) {
    const component = new Set();
    const stack = [startNode];
    const visited = new Set();

    while (stack.length > 0) {
      const node = stack.pop();
      if (visited.has(node)) continue;
      visited.add(node);
      component.add(node);

      for (const child of this.validEdges.get(node) || []) {
        if (!visited.has(child)) {
          stack.push(child);
        }
      }

      for (const [parent, children] of this.validEdges) {
        if (children.includes(node) && !visited.has(parent)) {
          stack.push(parent);
        }
      }
    }

    return component;
  }

  process(dataArray) {
    const edgeList = this.processData(dataArray);

    if (edgeList.length === 0) {
      return {
        hierarchies: [],
        invalid_entries: this.invalidEntries,
        duplicate_edges: this.duplicateEdges,
        summary: { total_trees: 0, total_cycles: 0, largest_tree_root: null }
      };
    }

    const roots = this.findRoots(edgeList);
    const hierarchies = [];
    const visited = new Set();
    let totalTrees = 0;
    let totalCycles = 0;
    let largestDepth = 0;
    let largestRoot = null;

    for (const root of roots) {
      if (visited.has(root)) continue;

      const component = this.getComponent(root);
      for (const node of component) visited.add(node);

      const isCyclic = this.hasCycle(component);

      if (isCyclic) {
        hierarchies.push({
          root: root,
          tree: {},
          has_cycle: true
        });
        totalCycles++;
      } else {
        const tree = {};
        tree[root] = this.buildTree(root, new Set());
        const depth = this.calculateDepth(root);

        hierarchies.push({
          root: root,
          tree: tree,
          depth: depth
        });

        totalTrees++;

        if (depth > largestDepth || (depth === largestDepth && (largestRoot === null || root < largestRoot))) {
          largestDepth = depth;
          largestRoot = root;
        }
      }
    }

    return {
      hierarchies,
      invalid_entries: this.invalidEntries,
      duplicate_edges: this.duplicateEdges,
      summary: {
        total_trees: totalTrees,
        total_cycles: totalCycles,
        largest_tree_root: largestRoot
      }
    };
  }
}

// UPDATE THESE WITH YOUR ACTUAL DETAILS
const USER_ID = "shamrutha16";
const EMAIL_ID = "ss5617@srmist.edu.in";
const COLLEGE_ROLL = "RA2311026010201";

app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({ error: 'data must be an array' });
    }

    const processor = new HierarchyProcessor();
    const result = processor.process(data);

    return res.json({
      user_id: USER_ID,
      email_id: EMAIL_ID,
      college_roll_number: COLLEGE_ROLL,
      ...result
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/', (req, res) => {
  res.json({ message: 'SRM BFHL API is running', endpoint: 'POST /bfhl' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
