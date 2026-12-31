import {type KnipConfig} from 'knip';

const config: KnipConfig = {
	treatConfigHintsAsErrors: true,
	entry: ['src/index.ts', 'src/**/*.test.ts', 'tests/e2e/**/*.e2e-test.ts'],
	project: ['src/**/*.ts', 'tests/**/*.ts', '*.config.ts'],
};

export default config;
