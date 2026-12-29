import { readFileSync } from 'node:fs';
import typescript from '@rollup/plugin-typescript';
import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import image from '@rollup/plugin-image';
import metablock from 'rollup-plugin-userscript-metablock';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
const isDevelopment = process.env.BUILD === 'development';

export default {
  input: 'src/index.ts',
  output: {
    file: 'dist/userscript.user.js',
    format: 'iife',
    name: 'UserScript',
    sourcemap: isDevelopment ? 'inline' : false,
  },
  onwarn(warning, warn) {
    if (warning.plugin === 'typescript' || warning.code === 'PLUGIN_WARNING') {
      throw new Error(warning.message);
    }
    warn(warning);
  },
  plugins: [
    resolve(),
    image(), // inlines src/assets/*.gif,png,jpg,svg as base64 data URIs
    typescript({
      tsconfig: './tsconfig.json',
      noEmitOnError: true,
    }),
    !isDevelopment && terser(),
    metablock({
      file: './meta.json',
      override: {
        version: pkg.version,
      },
    }),
  ],
};