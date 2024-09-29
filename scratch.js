process.stdin.resume();
process.stdin.setEncoding("utf-8");

let input = "";
let i = 0;

process.stdin.on("data", function (data) {
  input += data;
});

function getNum() {
  return parseInt(input[i++]);
}

function dfs(tree, a, vertex) {
  if (!tree[vertex].length) {
    return a[vertex];
  }

  let minimum = 1e12;

  for (let child of tree[vertex]) {
    minimum = Math.min(minimum, dfs(tree, a, child));
  }

  if (vertex == 1) return a[vertex] + minimum;
  else {
    if (a[vertex] >= minimum) return minimum;
    else return Math.floor((a[vertex] + minimum) / 2);
  }
}

function solve() {
  let n = getNum();

  let a = new Array(n + 1);
  for (let i = 0; i < n; ++i) {
    let vertex = i + 1;
    a[vertex] = getNum();
  }

  let tree = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; ++i) {
    let vertex = i + 2;
    let parent = getNum();
    tree[parent].push(vertex);
  }

  console.log(dfs(tree, a, 1));
}

function main() {
  let numTests = getNum();

  while (numTests--) solve();
}

process.stdin.on("end", function () {
  input = input.trim().split(/\s+/);

  main();
});

