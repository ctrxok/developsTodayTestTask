import { deleteQuiz, createQuiz, getAllQuizzes, getQuizById, } from "../services/quiz.service.js";
async function createQuizHandler(req, res) {
    try {
        await createQuiz(req.body);
        res.status(201).send({ message: "Quiz created successfully" });
    }
    catch {
        res.status(500).send({ error: "Failed to create quiz" });
    }
}
async function getAllQuizzesHandler(req, res) {
    try {
        req;
        const quizzes = await getAllQuizzes();
        res.json(quizzes);
    }
    catch {
        res.status(500).send({ error: "Failed to get quizzes" });
    }
}
async function getQuizByIdHandler(req, res) {
    try {
        const quiz = await getQuizById(Number(req.params.id));
        res.status(200).json(quiz);
    }
    catch {
        res.status(500).send({ error: "Failed to get quiz" });
    }
}
async function deleteQuizHandler(req, res) {
    try {
        await deleteQuiz(Number(req.params.id));
        res.status(200).send({ message: "Successful" });
    }
    catch {
        res.status(500).send({ error: "Failed to delete quiz" });
    }
}
export { deleteQuizHandler, createQuizHandler, getAllQuizzesHandler, getQuizByIdHandler, };
