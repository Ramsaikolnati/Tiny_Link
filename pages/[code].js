import { query } from "../lib/db";

export async function getServerSideProps({ params, res }) {
  const { code } = params;

  // Find the link by code
  const result = await query(
    `SELECT target_url FROM links WHERE code = $1`,
    [code]
  );

  // If not found → 404
  if (result.rowCount === 0) {
    res.statusCode = 404;
    return { props: {} };
  }

  const target = result.rows[0].target_url;

  // Update click count & timestamp
  await query(
    `UPDATE links
     SET clicks = clicks + 1,
         last_clicked = NOW()
     WHERE code = $1`,
    [code]
  );

  // Redirect to target URL
  res.setHeader("Location", target);
  res.statusCode = 302;
  res.end();

  return { props: {} };
}

export default function RedirectPage() {
  // Nothing needed here — redirect handled server-side
  return null;
}
