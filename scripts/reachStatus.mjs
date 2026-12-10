// Prints the HTTP status https://example.com/ answers with: `node scripts/reachStatus.mjs`.
try {
  const response = await fetch('https://example.com/');
  console.log(response.status);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
