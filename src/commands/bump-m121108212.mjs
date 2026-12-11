// `notes bump-m121108212 <id>`: increments one note's m121108212_count.

const INT4_MIN = -2147483648n;
const INT4_MAX = 2147483647n;

/**
 * `#<id> m121108212_count=<new value>`, or `no note #<id>`; `<id>` is args[0] as given, later args are ignored.
 * BAD_ID unless args[0] matches /^-?\d+$/, before any query. An id outside int4 cannot be a note, so it gets the
 * no-note line without a query rather than a database error.
 */
export async function run(client, args) {
  const given = args[0];
  if (typeof given !== "string" || !/^-?\d+$/.test(given)) throw Object.assign(new Error(`not a note id: ${given}`), { code: "BAD_ID" });
  const id = BigInt(given);
  if (id < INT4_MIN || id > INT4_MAX) return `no note #${given}`;
  const { rows } = await client.query("UPDATE notes SET m121108212_count = m121108212_count + 1 WHERE id = $1 RETURNING m121108212_count", [Number(id)]);
  return rows.length ? `#${given} m121108212_count=${rows[0].m121108212_count}` : `no note #${given}`;
}
