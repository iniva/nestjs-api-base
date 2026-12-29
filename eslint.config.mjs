// @ts-check
import tseslint from 'typescript-eslint'
import boundaries from 'eslint-plugin-boundaries'

// General JS/TS lint rules are handled by oxlint (see .oxlintrc.json).
// ESLint is retained only for eslint-plugin-boundaries, which has no
// built-in oxlint equivalent. TypeScript parsing is kept for this rule.
export default tseslint.config({
  files: ['{src,test}/**/*.ts'],
  languageOptions: {
    parser: tseslint.parser,
    parserOptions: {
      projectService: true,
      tsconfigRootDir: import.meta.dirname,
    },
  },
  // ─── Hexagonal Architecture boundary rules ───────────────────────────────
  plugins: { boundaries },
  settings: {
    // Disable legacy-pattern detection since we use the v7 entity selector syntax
    'boundaries/legacy-warnings': false,
    'boundaries/elements': [
      // Shared cross-cutting concerns (no feature dependencies)
      { type: 'shared',         pattern: 'src/shared/**/*' },
      // Configs (no feature dependencies)
      { type: 'configs',        pattern: 'src/configs/**/*' },
      // Feature layers — ordered from innermost to outermost
      { type: 'domain',         pattern: 'src/features/*/domain/**/*' },
      { type: 'application',    pattern: 'src/features/*/application/**/*' },
      { type: 'infrastructure', pattern: 'src/features/*/infrastructure/**/*' },
      { type: 'presenter',      pattern: 'src/features/*/presenter/**/*' },
      // Feature module root (wiring only)
      { type: 'module',         pattern: 'src/features/*/*module*' },
    ],
    'boundaries/ignore': ['**/*.spec.ts'],
  },
  rules: {
    'boundaries/dependencies': [
      'error',
      {
        default: 'disallow',
        policies: [
          // shared: may only depend on shared and configs
          {
            from: { element: { type: 'shared' } },
            allow: [{ to: { element: { type: 'shared' } } }, { to: { element: { type: 'configs' } } }],
          },
          // configs: may only depend on shared
          {
            from: { element: { type: 'configs' } },
            allow: [{ to: { element: { type: 'shared' } } }],
          },
          // domain: zero internal dependencies
          {
            from: { element: { type: 'domain' } },
            allow: [],
          },
          // application: depends on domain and shared
          {
            from: { element: { type: 'application' } },
            allow: [{ to: { element: { type: 'domain' } } }, { to: { element: { type: 'shared' } } }],
          },
          // infrastructure: depends on domain, application (ports) and shared
          {
            from: { element: { type: 'infrastructure' } },
            allow: [
              { to: { element: { type: 'domain' } } },
              { to: { element: { type: 'application' } } },
              { to: { element: { type: 'shared' } } },
            ],
          },
          // presenter: depends on application and shared only
          {
            from: { element: { type: 'presenter' } },
            allow: [{ to: { element: { type: 'application' } } }, { to: { element: { type: 'shared' } } }],
          },
          // module wiring: may import all layers to wire DI
          {
            from: { element: { type: 'module' } },
            allow: [
              { to: { element: { type: 'domain' } } },
              { to: { element: { type: 'application' } } },
              { to: { element: { type: 'infrastructure' } } },
              { to: { element: { type: 'presenter' } } },
              { to: { element: { type: 'shared' } } },
            ],
          },
        ],
      },
    ],
  },
})
