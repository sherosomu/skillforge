
import pool from "../db.js";

const problems = [
  {
    title: "FizzBuzz",
    slug: "fizzbuzz",
    difficulty: "Easy",
    type: "cp",
    statement:
`Print numbers from 1 to N. For multiples of 3 print "Fizz",
for multiples of 5 print "Buzz", and for multiples of both print "FizzBuzz".`,
    input_format: "Single integer N (1 ≤ N ≤ 10^5).",
    output_format: "N space/newline separated tokens.",
    constraints: "1 ≤ N ≤ 100000",
    sample_input: "15",
    sample_output: `1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz`,
    time_limit_ms: 1000,
    memory_limit_kb: 262144,
    tags: ["implementation","strings"]
  },
  {
    title: "Two Sum",
    slug: "two-sum",
    difficulty: "Easy",
    type: "cp",
    statement:
`Given an array of integers and a target, return indices (0-based)
of the two numbers such that they add up to target. Assume exactly one solution.`,
    input_format:
`n
a1 a2 ... an
target`,
    output_format: "i j (indices in increasing order).",
    constraints: "2 ≤ n ≤ 10^5, -10^9 ≤ ai, target ≤ 10^9",
    sample_input: `4
2 7 11 15
9`,
    sample_output: "0 1",
    time_limit_ms: 2000,
    memory_limit_kb: 262144,
    tags: ["hashing","array"]
  },
  {
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    difficulty: "Medium",
    type: "cp",
    statement:
`Given a string s containing only '()[]{}', determine if it is valid.
A string is valid if brackets are closed by the same type and in the correct order.`,
    input_format: "String s (1 ≤ |s| ≤ 10^5).",
    output_format: "YES or NO",
    constraints: "Use stack; O(n) expected.",
    sample_input: "()[]{}",
    sample_output: "YES",
    time_limit_ms: 1000,
    memory_limit_kb: 262144,
    tags: ["stack","string"]
  },
  {
    title: "Dijkstra Shortest Path",
    slug: "dijkstra-shortest-path",
    difficulty: "Hard",
    type: "cp",
    statement:
`Given a weighted directed graph (non-negative weights), compute shortest distances
from source node 1 to all nodes using Dijkstra.`,
    input_format:
`n m
u1 v1 w1
...
um vm wm`,
    output_format: "n space-separated distances; use -1 if unreachable.",
    constraints: "1 ≤ n ≤ 2e5, 1 ≤ m ≤ 2e5, 0 ≤ w ≤ 1e9",
    sample_input:
`5 6
1 2 2
1 3 5
2 3 1
2 4 2
3 5 3
4 5 1`,
    sample_output: "0 2 3 4 5",
    time_limit_ms: 2000,
    memory_limit_kb: 262144,
    tags: ["graphs","dijkstra","priority-queue"]
  }
];

async function seed() {
  const client = await pool.connect();
  try {
    console.log("🌱 Seeding problems...");
    for (const p of problems) {
      await client.query(
        `INSERT INTO problems
          (title, slug, difficulty, type, statement, input_format, output_format,
           constraints, sample_input, sample_output, time_limit_ms, memory_limit_kb, tags)
         VALUES
          ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
         ON CONFLICT (slug) DO NOTHING`,
        [
          p.title, p.slug, p.difficulty, p.type, p.statement, p.input_format, p.output_format,
          p.constraints, p.sample_input, p.sample_output, p.time_limit_ms, p.memory_limit_kb, p.tags
        ]
      );
    }
    console.log("✅ Seed complete.");
  } catch (e) {
    console.error("❌ Seed error:", e.message);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
