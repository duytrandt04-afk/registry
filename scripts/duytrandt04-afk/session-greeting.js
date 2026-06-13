// @argus-meta
// title: Session start greeting
// event: SessionStart
// runtime: node
// purpose: Print a friendly greeting to stderr when a coding session starts.
// @end

// Reads the hook payload on stdin (ignored here) and prints a greeting.
let data = ''
process.stdin.on('data', (c) => (data += c))
process.stdin.on('end', () => {
  console.error('[argus] session started — happy hacking!')
  process.exit(0)
})
