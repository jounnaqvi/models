import express from "express";
import { createText } from "../controllers/geminiController";
import { createDalleImage } from "../controllers/dalleController";
import { createImage } from "../controllers/imageController";
import { createDeepAIImage } from "../controllers/deepaiController";
import { createClaudeImage, createClaudeText } from "../controllers/claudeController";

const router = express.Router();

router.post("/generate-text", createText);
router.post("/dalle-image", createDalleImage);
router.post("/stability-image", createImage);
router.post("/generate", createDeepAIImage);
router.post("/claude-image", createClaudeImage);
router.post("/claude-text", createClaudeText);

export default router;
