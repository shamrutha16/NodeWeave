// Test cases - run via curl or Postman after deploying

const testCases = [
  {
    name: "Basic Tree",
    input: ["A->B", "B->C"],
    expectedDepth: 3,
    expectedTrees: 1
  },
  {
    name: "Cycle Detection",
    input: ["X->Y", "Y->Z", "Z->X"],
    expectedCycles: 1,
    expectedTrees: 0
  },
  {
    name: "Multiple Trees",
    input: ["A->B", "C->D"],
    expectedTrees: 2,
    expectedCycles: 0
  },
  {
    name: "Invalid + Duplicate",
    input: ["A->B", "A->B", "hello", "1->2"],
    expectedTrees: 1,
    expectedInvalid: 2,
    expectedDuplicate: 1
  },
  {
    name: "Self Loop",
    input: ["A->A"],
    expectedInvalid: 1,
    expectedTrees: 0
  },
  {
    name: "Multi-parent (First Wins)",
    input: ["A->D", "B->D", "A->B"],
    expectedTrees: 1
  },
  {
    name: "Complex Mixed",
    input: [
      "A->B", "A->C", "B->D", "C->E", "E->F",
      "X->Y", "Y->Z", "Z->X",
      "P->Q", "Q->R",
      "G->H", "G->H", "G->I",
      "hello", "1->2", "A->"
    ],
    expectedTrees: 3,
    expectedCycles: 1,
    expectedInvalid: 3,
    expectedDuplicate: 1
  }
];

// Run one test
async function runTest(testCase) {
  const response = await fetch('/bfhl', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: testCase.input })
  });
  const result = await response.json();
  console.log(`Test: ${testCase.name}`);
  console.log('Result:', result);
  console.log('---\n');
}

// Run all tests
async function runAllTests() {
  for (const test of testCases) {
    await runTest(test);
  }
}
