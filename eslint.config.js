import { globalIgnores } from 'eslint/config';
import config from 'eslint-config/api-team.js';

export default [
  ...config,
  globalIgnores(['dist/**', 'node_modules/**']),
  {
    rules: {
      'comma-dangle': ['error', 'never']
    }
  }
];
