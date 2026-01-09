import express from "express";
import { processRequirement, approveScenario } from "../controllers/scenarioController.js";

const router = express.Router();
router.post("/generate", processRequirement);
router.post("/approve", approveScenario);

export default router;
