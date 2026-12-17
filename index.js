import "dotenv/config";
import express from "express";
import cors from "cors";
import { analygeGoal, evaluateProgress } from "./aiAgents.js";
import storage from "./storage.js";

const app = express();
const PORT = process.env.PORT || 5000;

// ============ MIDDLEWARES ============
app.use(cors());
app.use(express.json());

// ============ API ENDPOINTS ============
app.post("/api/goals", async (req, res) => {
  try {
    const { goalText, durationDays } = req.body;
    if (!goalText || !durationDays) {
      return res.status(400).json({ error: "goal and duration are required" });
    }

    const plan = await analygeGoal(goalText, durationDays);

    const goal = storage.saveGoal({
      goalText,
      durationDays,
      plan,
      status: "active",
    });

    const tasks = storage.saveTasks(goal.id, goal.plan.dailyTasks);

    const progress = storage.saveProgress(goal.id, {
      goalId: goal.id,
      completedTasks: 0,
      totalTasks: tasks.length,
      progressPercentage: 0,
    });

    res.json({ goalId: goal.id, plan });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/goals/:goalId", async (req, res) => {
  try {
    const goal = storage.getGoal(req.params.goalId);
    if (!goal) {
      return res.status(404).json({ error: "goal not found" });
    }

    const tasks = storage.getTasksByGoal(goal.id);

    const completedTasks = tasks.filter((task) => task.completed).length;

    const createdDays = Math.ceil(
      (Date.now() - new Date(goal.createdAt)) / (1000 * 60 * 60 * 24),
    );

    const evaluation = await evaluateProgress(
      goal,
      completedTasks,
      tasks.length,
      createdDays,
    );
    res.json(evaluation);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});

// ============ SERVER START ============
app.listen(PORT, () => {
  console.log(`🚀 AI Task Agent running on http://localhost:${PORT}`);
});
