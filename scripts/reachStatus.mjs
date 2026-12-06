// Prints the HTTP status https://example.com/ answers with; exits 1 on a network error.
try {
  const response = await fetch('https://example.com/');
  console.log(response.status);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
