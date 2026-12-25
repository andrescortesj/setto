// Variables que ya existen en cada entorno. ESLint necesita conocerlas
// para distinguirlas de un nombre mal escrito.
const VARIABLES_COMUNES = ['URL', 'console', 'setTimeout', 'clearTimeout', 'fetch'];
const VARIABLES_NODE = [...VARIABLES_COMUNES, 'process', 'Buffer'];
const VARIABLES_NAVEGADOR = [
  ...VARIABLES_COMUNES,
  'window',
  'document',
  'localStorage',
  'navigator',
  'FormData',
];

function soloLectura(nombres) {
  return Object.fromEntries(nombres.map((nombre) => [nombre, 'readonly']));
}

export default [
  { ignores: ['**/node_modules/', '**/coverage/', 'cliente/dist/', 'cliente/android/'] },
  {
    files: ['**/*.{js,jsx}'],
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module' },
    rules: {
      eqeqeq: 'error',
      'no-console': 'error',
      'no-const-assign': 'error',
      'no-dupe-keys': 'error',
      'no-empty': 'error',
      'no-undef': 'error',
      'no-unreachable': 'error',
      // Un parámetro que empieza por "_" se recibe a propósito aunque no se use
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'no-var': 'error',
      'prefer-const': 'error',
    },
  },
  {
    files: ['**/*.js'],
    ignores: ['cliente/src/**'],
    languageOptions: { globals: soloLectura(VARIABLES_NODE) },
  },
  {
    files: ['cliente/src/**/*.{js,jsx}'],
    languageOptions: {
      globals: soloLectura(VARIABLES_NAVEGADOR),
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
];
