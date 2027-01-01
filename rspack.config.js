import { defineConfig } from '@rspack/cli';
import rspack from '@rspack/core';
import path from 'path';
import { fileURLToPath } from 'url';
import { PAGES, SITE_URL } from './src/pages.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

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
    ...PAGES.map((page) => new rspack.HtmlRspackPlugin({
      template: './index.html',
      filename: page.file,
      templateParameters: {
        title: page.title,
        description: page.description,
        url: `${SITE_URL}${page.path}`,
      },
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
