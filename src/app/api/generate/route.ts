import OpenAI from "openai";

const openai = new OpenAI({
apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
try {
const body = await req.json();


const notes = body.notes;

const completion = await openai.chat.completions.create({
  model: "gpt-4o-mini",

  messages: [
    {
role: "system",
content: `
You are an AI tutoring assistant.

Return responses in this EXACT format:

SUMMARY:
1-2 concise sentences.

PLAN:
1 concise sentence describing next session.

HOMEWORK:
1 concise homework assignment.

DO NOT use bullet points.
DO NOT use markdown.
DO NOT sound overly enthusiastic.
DO NOT write like an email.
Keep responses short, practical, and professional.
`,
},

  ],
});

return Response.json({
  response: completion.choices[0].message.content,
});


} catch (error) {
console.log("OPENAI ERROR:", error);

return Response.json({
  response: "Something broke. Check terminal.",
});

}
}

