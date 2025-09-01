import { Router } from "express";
import {
  getAllQuizzesHandler,
  getQuizByIdHandler,
  deleteQuizHandler,
  createQuizHandler,
} from "../controllers/quiz.controller.js";

const router = Router();

router.get("/quizzes", getAllQuizzesHandler);
router.get("/quizzes/:id", getQuizByIdHandler);
router.post("/quizzes", createQuizHandler);
router.delete("/quizzes/:id", deleteQuizHandler);

export default router;
