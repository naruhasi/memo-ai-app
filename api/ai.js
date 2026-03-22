export async function POST(request) {

  const { content } = await request.json()

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "あなたは優しいメモアドバイザーです。短く一言コメントしてください。"
        },
        {
          role: "user",
          content: content
        }
      ]
    })
  })

  const data = await response.json()

  return new Response(
    JSON.stringify({ result: data.choices[0].message.content }),
    { status: 200 }
  )
}