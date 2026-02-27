const { resolve } = require('node:path');
const project = resolve(process.cwd(), 'tsconfig.json');

/** @type {import("eslint").Linter.Config} */
module.exports = {
  extends: [require.resolve('./base.js'), 'next/core-web-vitals'],
  parserOptions: {
    project,
  },
  settings: {
    'import/resolver': {
      typescript: { project },
    },
  },
  rules: {
    '@next/next/no-html-link-for-pages': 'off',
  },
};
