export default {
  bracketSpacing: true,
  singleQuote: true,
  semi: true,
  printWidth: 80,
  tabWidth: 2,
  trailingComma: 'all',
  arrowParens: 'avoid',
  singleAttributePerLine: true,
  plugins: ['prettier-plugin-tailwindcss'],
  tailwindStylesheet: './src/styles/index.css',
  tailwindFunctions: ['cva', 'sva', 'cx'],
};
