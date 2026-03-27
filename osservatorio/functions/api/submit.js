export async function onRequestPost(context) {
  try {
    const body = await context.request.json();

    const answers = body.answers;
    const freeText = body.freeText || "";

    await context.env.DB
      .prepare(
        `INSERT INTO submissions (answers_json, free_text)
         VALUES (?1, ?2)`
      )
      .bind(JSON.stringify(answers), freeText)
      .run();

    return new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" }
    });

  } catch (error) {
    return new Response(JSON.stringify({ ok: false }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}