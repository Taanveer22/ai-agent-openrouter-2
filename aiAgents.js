import "dotenv/config";
import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

// ========= FUNCTION 01
async function main() {
  const response = await openai.responses.create({
    model: "openrouter/free",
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
      model: "openrouter/free",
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

// =============== FUNCTION 03
export async function evaluateProgress(
  goal,
  completedTasks,
  totalTasks,
  createdDays,
) {
  const completionRate = ((completedTasks / totalTasks) * 100).toFixed(2);
  const expectedRate = ((createdDays / goal.durationDays) * 100).toFixed(2);
  const onTrack = completionRate >= expectedRate - 10;

  const systemPrompt = `You are a supportive and smart productivity coach. Be encouraging but honest . Adapt your tone based on performance`;

  const userPrompt = `Learning Goal : "${goal.goalText}"
                  Duration Days : ${goal.durationDays}
                  Elapsed Days : ${createdDays}
                  Task Competion Rate : ${completionRate}
                  Expected Task Completion Rate : ${expectedRate}
                  Status : ${onTrack ? "ontrack" : "behind"}

                  Generate: 
                  1. performance analysis
                  2. specific encouragement
                  3. recommend next actions (just 1-3 lines)
                  4. weekly tips

                  Return as JSON: 
                  {
                  "analysis": "...",
                  "encouragement": "...",
                  "nextActions": "...",
                  "tips": "...",
                  }
  `;

  try {
    const response = await openai.responses.create({
      model: "openrouter/free",
      input: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
      temperature: 0.8,
    });

    console.log(response.output);
    console.log(response.output_text);

    const content = response.output_text;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    return JSON.parse(jsonMatch);
  } catch (error) {
    console.log(error);
  }
}
// evaluateProgress();
