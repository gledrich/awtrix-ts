import config from 'eslint-config/api-team.js';

export default [...config, { ignores: ['dist/**', 'node_modules/**'] }];
