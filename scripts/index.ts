import { getNum, getNums, run } from "./lib/io";
import { Queue } from "./lib/queue";

type Obj = {
  index: number;
  x: number;
  y: number;
  adj: Obj[];
  indegree: number;
};

run(async () => {
  const n = await getNum();
  const graph: Obj[] = [];
  for (let i = 0; i < n; ++i) {
    const [x, y] = await getNums();
    graph.push({
      index: i,
      x,
      y,
      adj: [],
      indegree: 0
    });
  }
  for (let i = 0; i < n; ++i) {
    for (let j = 0; j < n; ++j) {
      if (j === i) continue;
      const u = graph[i];
      const v = graph[j];
      // is there an edge from u to v?
      if (v.x <= u.x && v.y <= u.y) u.adj.push(v);
    }
  }

  const queue = new Queue<Obj>();
  const res = [];

  for (let i = 0; i < n; ++i) {
    const u = graph[i];

    for (const v of u.adj) {
      ++v.indegree;
    }
  }
  
  for (const obj of graph)
    console.log(obj.x, obj.y, obj.indegree);

  for (let i = 0; i < n; i++) {
    const u = graph[i];
    if (u.indegree === 0) queue.push(u);
  }

  // Kahn’s Algorithm
  while (queue.size > 0) {
    const u = queue.pop() as Obj;
    res.push(u);
    for (const v of u.adj) {
      --v.indegree;
      if (v.indegree === 0) queue.push(v);
    }
  }

  console.log(res.length);
});
