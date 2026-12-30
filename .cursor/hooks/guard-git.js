// Cursor beforeShellExecution hook: stops an agent from skipping the git hooks
// or rewriting main. The checks themselves live in .githooks/ so they run for
// people and every agent tool, not only Cursor.
let input = '';
process.stdin.on('data', (d) => {
  input += d;
});
process.stdin.on('end', () => {
  let command = '';
  try {
    command = String(JSON.parse(input).command || '');
  } catch {
    command = '';
  }

  const deny = (reason) => {
    process.stdout.write(
      `${JSON.stringify({
        permission: 'deny',
        user_message: reason,
        agent_message: `${reason} Fix the failing check instead; see AGENTS.md "Testing tiers".`,
      })}\n`,
    );
  };

  if (/(^|\s)(--no-verify|-n)(\s|$)/.test(command) && /git\s+commit/.test(command)) {
    deny('Blocked: git commit with --no-verify skips the pre-commit checks.');
  } else if (/git\s+push/.test(command) && /--no-verify/.test(command)) {
    deny('Blocked: git push with --no-verify skips the pre-push checks.');
  } else if (/git\s+push/.test(command) && /(--force|-f\b|\+main)/.test(command) && /\bmain\b/.test(command)) {
    deny('Blocked: force-pushing main is not allowed.');
  } else if (/git\s+config\s+.*core\.hooksPath/.test(command)) {
    deny('Blocked: changing core.hooksPath would turn the repo hooks off.');
  } else {
    process.stdout.write('{ "permission": "allow" }\n');
  }
});
