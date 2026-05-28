exports.handler = async (event) => {
  const { vibe } = JSON.parse(event.body);

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "Return ONLY a JSON array of 5 movies with fields: title, year, genre, reason (max 20 words), posterQuery, vibeScore (70-99), whyThisForYou. No markdown, no explanation."
        },
        {
          role: "user",
          content: `My vibe: "${vibe}". Give 5 recommendations.`
        }
      ],
      max_tokens: 1000,
      temperature: 0.8
    })
  });

  const data = await response.json();
  const text = data.choices[0].message.content.replace(/```json|```/g, "").trim();

  return {
    statusCode: 200,
    body: JSON.stringify(JSON.parse(text))
  };
};