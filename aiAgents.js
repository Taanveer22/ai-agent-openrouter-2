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
// main();

async function analygeGoal() {
  const goalText = "Learn Python";
  const durationDays = 28;

  const prompt = `User wants to ${goalText} within ${durationDays} days.

                  Create a structured learnig plan with :
                  1. main milestones for each week
                  2. daily tasks for each day
                  3. success metrics
                  4. potential challenges
                  4. motivational approach

                  Return as JSON with this structure: 
                  {
                  "milestones" : ["milestone1", "milestone2", ...],
                  "dailyTasks" : [{"day": 1, "title": "...", "description": "..."}],
                  "metrics" : ["metric1", "metric2", ...],
                  "challenges: ["challenge1", "challenge2", ...],
                  "approaches: "..."
                  }
  `;

  try {
    const response = await openai.responses.create({
      model: "meta/muse-ember-1.1:free",
      input: [{ role: "user", content: prompt }],
    });

    console.log(response.output_text);
  } catch (error) {
    console.log(error);
  }
}
analygeGoal();
