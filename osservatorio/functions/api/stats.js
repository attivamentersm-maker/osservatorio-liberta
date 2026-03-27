export async function onRequestGet(context) {
  try {
    const totalResult = await context.env.DB
      .prepare(`SELECT COUNT(*) AS total FROM submissions`)
      .first();

    const textResult = await context.env.DB
      .prepare(`
        SELECT COUNT(*) AS total_text
        FROM submissions
        WHERE free_text IS NOT NULL
          AND TRIM(free_text) <> ''
      `)
      .first();

    const latestRows = await context.env.DB
      .prepare(`
        SELECT id, created_at, free_text, source, version
        FROM submissions
        ORDER BY id DESC
        LIMIT 10
      `)
      .all();

    return new Response(
      JSON.stringify({
        ok: true,
        totalSubmissions: totalResult?.total || 0,
        totalTexts: textResult?.total_text || 0,
        latest: latestRows?.results || []
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" }
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: "Errore nel recupero statistiche."
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
}