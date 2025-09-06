import { Router } from "express"
import { handleAddQuestions, handleGetQuizes, handleLeaderBoard, handleSubmitQuiz } from "../controllers/quizesQuestion.js";

const router = Router();

router.post("/", handleAddQuestions);
router.get("/", handleGetQuizes);
router.get("/leaderBoard", handleLeaderBoard);
router.post("/submit", handleSubmitQuiz)

export default router;