import { defineConfig } from '@rspack/cli';
import base from './rspack.config.js';

export default defineConfig({
  target: 'node',
  entry: { prerender: './src/prerender.jsx' },
  output: {
    path: new URL('.prerender', import.meta.url).pathname,
    filename: '[name].cjs',
    library: { type: 'commonjs2' },
  },
  resolve: base.resolve,
  module: base.module,
});
