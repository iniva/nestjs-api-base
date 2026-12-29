const { resolve: resolvePath } = require('node:path') as typeof import('node:path')

const integrationConfig: import('vitest/config').ViteUserConfig = {
  resolve: {
    alias: [
      { find: '@Test', replacement: resolvePath(__dirname, 'test/integration') },
      { find: '@', replacement: resolvePath(__dirname, 'src') },
    ],
  },
  test: {
    environment: 'node',
    include: ['test/integration/features/**/*.spec.ts'],
    fileParallelism: false,
    coverage: {
      provider: 'v8',
      reportsDirectory: './coverage/integration',
      reporter: ['clover', 'json', 'lcov', 'text'],
      include: ['src/**/*.{js,ts}'],
      exclude: ['src/**/*.{spec,test}.{js,ts}'],
    },
  },
}

module.exports = integrationConfig
