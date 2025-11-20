import { query } from "../../../lib/db";

const CODE_REGEX = /^[A-Za-z0-9]{6,8}$/;

// Validate URL
function validateUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

// Generate random short code (6 characters)
function generateCode(length = 6) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export default async function handler(req, res) {
  // ----------------------------------
  // POST /api/links -> Create a new link
  // ----------------------------------
  if (req.method === "POST") {
    const { url, code: customCode } = req.body;

    // Validate URL
    if (!url || !validateUrl(url)) {
      return res.status(400).json({ error: "Invalid URL" });
    }

    let finalCode = customCode;

    // Validate custom code format
    if (finalCode) {
      if (!CODE_REGEX.test(finalCode)) {
        return res
          .status(400)
          .json({ error: "Code must be 6–8 alphanumeric characters" });
      }
    } else {
      // Generate unique code automatically
      for (let i = 0; i < 5; i++) {
        const candidate = generateCode(6);
        const existing = await query(
          "SELECT code FROM links WHERE code = $1",
          [candidate]
        );
        if (existing.rowCount === 0) {
          finalCode = candidate;
          break;
        }
      }

      if (!finalCode) {
        return res
          .status(500)
          .json({ error: "Unable to generate unique short code" });
      }
    }

    // Check if code already exists
    const exists = await query("SELECT code FROM links WHERE code = $1", [
      finalCode,
    ]);
    if (exists.rowCount > 0) {
      return res.status(409).json({ error: "Code already exists" });
    }

    // Insert into database
    const result = await query(
      `INSERT INTO links (code, target_url)
       VALUES ($1, $2)
       RETURNING code, target_url, clicks, last_clicked, created_at`,
      [finalCode, url]
    );

    return res.status(201).json(result.rows[0]);
  }

  // ----------------------------------
  // GET /api/links -> List all links
  // ----------------------------------
  if (req.method === "GET") {
    const result = await query(
      `SELECT code, target_url, clicks, last_clicked, created_at
       FROM links ORDER BY created_at DESC`
    );
    return res.status(200).json(result.rows);
  }

  // ----------------------------------
  // Method Not Allowed
  // ----------------------------------
  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).end();
}
