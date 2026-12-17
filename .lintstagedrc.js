module.exports = {
  '*.(js|jsx|ts|tsx)': 'npx oxlint --fix',
  '!(*package-lock).(js|jsx|ts|tsx|json|md|yml|yaml|css)': 'npx oxfmt',
}
