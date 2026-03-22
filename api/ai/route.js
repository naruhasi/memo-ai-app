export async function POST(req) {
  const body = await req.json();
  const { text } = body;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "あなたは優秀なアシスタントです" },
        { role: "user", content: text }
      ]
    })
  });

  const data = await response.json();

  return new Response(JSON.stringify({
    result: data.choices[0].message.content
  }), {
    headers: { "Content-Type": "application/json" }
  });
}
export async function POST(req) {
  try {
    const body = await req.json();
    const { text } = body;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "あなたは優秀なアシスタントです" },
          { role: "user", content: text }
        ]
      })
    });

    const data = await response.json();

    return new Response(JSON.stringify({
      result: data.choices[0].message.content
    }), {
      headers: { "Content-Type": "application/json" }
    });

  } catch (error) {
    console.error("APIエラー:", error);

    return new Response(JSON.stringify({
      error: error.message
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}