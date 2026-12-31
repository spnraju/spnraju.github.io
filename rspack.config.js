import { defineConfig } from '@rspack/cli';
import rspack from '@rspack/core';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// GitHub Pages serves /timeline from timeline.html, so each App.jsx route needs its own file to avoid a 404.
const pages = ['index', 'timeline', 'projects', 'contact'];

export default defineConfig({
  entry: {
    main: './src/main.jsx',
  },
  output: {
    publicPath: '/',
    filename: '[name].[contenthash].js',
  },
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  module: {
    rules: [
      {
        test: /\.jsx$/,
        type: 'javascript/auto',
        use: [
          {
            loader: 'builtin:swc-loader',
            options: {
              jsc: {
                parser: {
                  syntax: 'ecmascript',
                  jsx: true,
                },
                transform: {
                  react: {
                    runtime: 'automatic',
                  },
                },
              },
            },
          },
        ],
      },
      {
        test: /\.css$/,
        type: 'css',
      },
    ],
  },
  plugins: [
    ...pages.map((page) => new rspack.HtmlRspackPlugin({
      template: './index.html',
      filename: `${page}.html`,
    })),
  ],
  experiments: {
    lazyBarrel: false,
  },
  devServer: {
    port: 3000,
    hot: true,
    historyApiFallback: true,
  },
});
