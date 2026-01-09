import { generateScenarios } from "../services/llmService.js";
import { validateScenarios } from "../services/validatorService.js";
import Approval from "../models/Approval.js";
import { runPlaywrightTest } from "../services/executorService.js";

export const processRequirement = async (req, res) => {
  try {
    const scenarios = await generateScenarios(req.body.text);
    const result = validateScenarios(scenarios);
    res.json({ scenarios, result });
  } catch (error) {
    console.error("Error generating scenarios:", error);
    res.status(500).json({ 
      error: "Failed to generate scenarios", 
      message: error.message 
    });
  }
};

export const approveScenario = async (req, res) => {
  await Approval.create({ scenario: req.body.scenario });
  runPlaywrightTest();
  res.send("Approved and Executed");
};
