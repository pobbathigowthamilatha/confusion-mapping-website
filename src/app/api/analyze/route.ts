import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { query } = await req.json();

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: `
You are a career guidance assistant.

User query: ${query}

Respond in this format:

Focus More:
- Provide key areas to focus on

Focus Less:
- Provide distractions to avoid

Balance Tips:
- Give practical balance advice

Action Steps:
- Give clear actionable steps
                  `,
                                },
                            ],
                        },
                    ],
                }),
            }
        );

        const data = await response.json();

        const aiText =
            data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            data?.error?.message ||
            "No response from AI";

        return NextResponse.json({ result: aiText });

    } catch (error) {
        console.error("API Error:", error);

        return NextResponse.json(
            { result: "Server error while calling AI" },
            { status: 500 }
        );
    }
}