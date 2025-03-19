module.exports = {
  target: "node",
  entry: "./index.ts",
  output: {
    filename: "index.js",
    path: require("path").resolve(__dirname),
  },
  resolve: {
    extensions: [".ts"],
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
    ],
  },
  mode: "production",
};
