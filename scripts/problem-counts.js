const axios = require("axios");

axios
  .get("https://codeforces.com/api/user.status?handle=swseverance")
  .then(({ data: { result } }) => {
    const map = {};

    for (let i = 0; i < result.length; ++i) {
      const rating = result[i].problem.rating || "Not yet rated";

      if (map[rating] === undefined) map[rating] = 0;
      ++map[rating];
    }

    const table = [];

    for (const [rating, count] of Object.entries(map)) {
      table.push({
        rating: parseInt(rating),
        count,
      });
    }

    console.table(table);
  });
