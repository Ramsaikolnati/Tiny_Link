import { query } from "../../../lib/db";

export default async function handler(req, res) {
  const { code } = req.query;

  // GET /api/links/:code -> Get link stats
  if (req.method === "GET") {
    const result = await query(
      `SELECT code, target_url, clicks, last_clicked, created_at
       FROM links
       WHERE code = $1`,
      [code]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Not found" });
    }

    return res.status(200).json(result.rows[0]);
  }

  // DELETE /api/links/:code -> Delete link
  if (req.method === "DELETE") {
    const result = await query(
      `DELETE FROM links WHERE code = $1 RETURNING code`,
      [code]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Not found" });
    }

    return res.status(204).end();
  }

  res.setHeader("Allow", ["GET", "DELETE"]);
  return res.status(405).end();
}
