import { InferenceClient } from "@huggingface/inference";

const hf = new InferenceClient(process.env.HF_TOKEN);

export async function POST(request: Request) {
  try {
    const { image } = await request.json();

    if (!image || typeof image !== "string") {
      return Response.json(
        { error: "No valid image was provided." },
        { status: 400 }
      );
    }

    const result = await hf.chatCompletion({
      model: "moonshotai/Kimi-K3:baseten",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `
You are the world's most unnecessarily serious potato expert.

Look at this image and determine how likely it is to contain a potato.

Return ONLY valid JSON in exactly this format:

{
  "potatoProbability": 0.0,
  "object": "what the object actually is",
  "verdict": "short funny verdict",
  "reasoning": "short funny scientific explanation"
}

Rules:
- potatoProbability must be a decimal from 0 to 100 with exactly 1 decimal place.
- object should identify what is actually shown.
- verdict should be funny.
- reasoning should be 1-3 sentences.
- Do not use markdown.
- Do not put the JSON inside a code block.
- You are allowed to be hilariously wrong.
              `,
            },
            {
              type: "image_url",
              image_url: {
                url: image,
              },
            },
          ],
        },
      ],
    });

    const text = result.choices[0]?.message?.content;

    if (!text || typeof text !== "string") {
      throw new Error("The AI returned no result.");
    }

    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const data = JSON.parse(cleaned);

    return Response.json(data);
  } catch (error: any) {
    console.error("POTATO AI ERROR:", error);
    console.error("HF RESPONSE:", error?.httpResponse?.body);

    return Response.json(
      {
        error:
          error?.httpResponse?.body?.error ||
          error?.message ||
          "The potato scientists have malfunctioned.",
      },
      { status: 500 }
    );
  }
}