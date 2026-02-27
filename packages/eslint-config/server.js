const { resolve } = require('node:path');
const project = resolve(process.cwd(), 'tsconfig.json');

/** @type {import("eslint").Linter.Config} */
module.exports = {
  extends: [require.resolve('./base.js')],
  parserOptions: {
    project,
  },
  env: {
    node: true,
  },
  rules: {
    '@typescript-eslint/no-require-imports': 'off',
  },
};
