export default {
  '*.{mjs,js,jsx,ts,tsx}': [
    'oxfmt --no-error-on-unmatched-pattern',
    'oxlint --fix --no-error-on-unmatched-pattern',
  ],
  '*.{css,json,md}': ['oxfmt --no-error-on-unmatched-pattern'],
};
