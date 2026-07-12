"use strict";

process.stdin.setEncoding("utf8");

process.stdin.on("data", (chunk) => {
  console.log('data', chunk);
});

process.stdin.on("end", (e) => {
  console.log('porcess ended', e);
});

process.stdin.on("error", (e) => {
  console.log('oh no an error', e);
});
