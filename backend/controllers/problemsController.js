import pool from "../db.js";

export const listProblems = async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, title, slug, difficulty, type, tags, created_at FROM problems ORDER BY id ASC"
    );
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getProblemBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const { rows } = await pool.query(
      `SELECT id, title, slug, difficulty, type, statement, input_format, output_format,
              constraints, sample_input, sample_output, time_limit_ms, memory_limit_kb, tags
       FROM problems WHERE slug = $1`,
      [slug]
    );
    if (rows.length === 0) return res.status(404).json({ error: "Problem not found" });
    res.json(rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
