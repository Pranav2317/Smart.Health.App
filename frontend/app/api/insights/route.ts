import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "GROQ_API_KEY is not configured" }, { status: 500 });
  }

  try {
    const { nutrients } = await request.json();

    const prompt = `
    Based on the nutritional values: ${JSON.stringify({ nutrients })},
    please analyze the potential health benefits, risks, and provide actionable recommendations.

    Health Benefits:
    List the potential health benefits based on the nutrients provided (e.g., high fiber, low sugar, etc.).

    Health Risks:
    Identify any health risks based on high levels of certain nutrients (e.g., high sodium, sugar, etc.).

    Recommendations:
    Provide dietary recommendations or suggestions for improvement, based on the analysis of the nutritional values.
    `;

    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!groqRes.ok) {
      const detail = await groqRes.text();
      return NextResponse.json({ error: "Groq request failed", detail }, { status: groqRes.status });
    }

    const data = await groqRes.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || "Failed to fetch insights" }, { status: 500 });
  }
}
