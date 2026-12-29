const { resolve } = require('node:path') as typeof import('node:path')

const config: import('vitest/config').ViteUserConfig = {
  resolve: {
    alias: [
      { find: '@Test', replacement: resolve(__dirname, 'test/integration') },
      { find: '@', replacement: resolve(__dirname, 'src') },
    ],
  },
  test: {
    environment: 'node',
    include: ['src/**/*.{spec,test}.{js,jsx,ts,tsx}'],
    coverage: {
      provider: 'v8',
      reportsDirectory: './coverage',
      reporter: ['clover', 'json', 'lcov', 'text'],
      include: ['src/**/*.{js,ts}'],
      exclude: ['src/**/*.{spec,test}.{js,ts}'],
    },
  },
}

module.exports = config
