import express from "express";
import { calculateATSScore } from "../controllers/atsController.js";

const router = express.Router();

router.post("/calculate-score", calculateATSScore);

export default router;