const TerserPlugin = require("terser-webpack-plugin");

module.exports = {
  target: "node",
  entry: "./src/index.ts",
  output: {
    filename: "index.js",
    path: require("path").resolve(__dirname, "dist"),
  },
  resolve: {
    extensions: [".ts", ".js"],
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
  optimization: {
    minimizer: [
      new TerserPlugin({
        extractComments: false,
      }),
    ],
  },
  mode: 'production'
};
