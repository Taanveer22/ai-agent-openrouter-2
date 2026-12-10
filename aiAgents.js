import "dotenv/config";
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

async function main() {
  const response = await openai.responses.create({
    model: "meta/muse-ember-1.1:free",
    input: [{ role: "user", content: "what is agentic ai" }],
  });

  console.log(response.output_text);
}
main();
