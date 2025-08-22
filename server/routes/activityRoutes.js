import express from "express";
import { createActivity, listActivities, todaySummary } from "../controllers/activityController.js";

const router = express.Router();

router.post("/", createActivity);
router.get("/", listActivities);
router.get("/summary/today", todaySummary);

export default router;