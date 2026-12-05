// Prints the HTTP status https://example.com/ answers with; on a network error, its message to stderr and exit 1.
try {
  const response = await fetch("https://example.com/");
  console.log(response.status);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
