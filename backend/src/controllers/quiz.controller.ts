import {
  deleteQuiz,
  createQuiz,
  getAllQuizzes,
  getQuizById,
} from "../services/quiz.service.js";

import { Request, Response } from "express";

async function createQuizHandler(req: Request, res: Response) {
  try {
    await createQuiz(req.body);
    res.status(201).send({ message: "Quiz created successfully" });
  } catch {
    res.status(500).send({ error: "Failed to create quiz" });
  }
}

async function getAllQuizzesHandler(req: Request, res: Response) {
  try {
    const quizzes = await getAllQuizzes();
    res.status(200).json(quizzes);
  } catch {
    res.status(500).send({ error: "Failed to get quizzes" });
  }
}

async function getQuizByIdHandler(req: Request, res: Response) {
  try {
    const quiz = await getQuizById(Number(req.params.id));
    res.status(200).json(quiz);
  } catch {
    res.status(500).send({ error: "Failed to get quiz" });
  }
}

async function deleteQuizHandler(req: Request, res: Response) {
  try {
    await deleteQuiz(Number(req.params.id));
    res.status(200).send({ message: "Successful" });
  } catch {
    res.status(500).send({ error: "Failed to delete quiz" });
  }
}

export {
  deleteQuizHandler,
  createQuizHandler,
  getAllQuizzesHandler,
  getQuizByIdHandler,
};
