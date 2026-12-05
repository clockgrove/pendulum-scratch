try {
  const res = await fetch('https://example.com/');
  console.log(res.status);
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
