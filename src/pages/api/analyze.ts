import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ result: "Method Not Allowed" });
    }

    try {
        const { query } = req.body;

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

        return res.status(200).json({ result: aiText });

    } catch (error) {
        console.error("API Error:", error);

        return res.status(500).json(
            { result: "Server error while calling AI" }
        );
    }
}
