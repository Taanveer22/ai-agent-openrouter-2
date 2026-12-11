import "dotenv/config";
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

// ========= FUNCTION 01
async function main() {
  const response = await openai.responses.create({
    model: "meta/muse-ember-1.1:free",
    input: [{ role: "user", content: "what is agentic ai" }],
  });

  console.log(response.output_text);
}
// main();

// =============== FUNCTION 02
export async function analygeGoal(goalText, durationDays) {
  const systemPrompt =
    "You are an expert personal productivity coach and learning specialist. Create actionable & structured plan.";

  const userPrompt = `I want to ${goalText} within ${durationDays} days.

                  Create a structured learnig plan with :
                  1. main milestones for each week
                  2. daily tasks for each day
                  3. success metrics
                  4. potential challenges
                  5. motivational approach

                  Return as JSON with this structure: 
                  {
                  "milestones" : ["milestone1", "milestone2", ...],
                  "dailyTasks" : [{"day": 1, "title": "...", "description": "..."}],
                  "metrics" : ["metric1", "metric2", ...],
                  "challenges: ["challenge1", "challenge2", ...],
                  "approaches: "...",
                  }
  `;

  try {
    const response = await openai.responses.create({
      model: "meta/muse-ember-1.1:free",
      input: [
        {
          role: "system",
          content: systemPrompt,
        },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
    });

    console.log(response.output_text);
    const content = response.output_text;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    return JSON.parse(jsonMatch);
  } catch (error) {
    console.log(error);
  }
}
// analygeGoal();
