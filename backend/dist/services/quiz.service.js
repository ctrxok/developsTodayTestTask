import prisma from "../config/db.config.js";
async function createQuiz(data) {
    const quiz = await prisma.quiz.create({
        data: {
            title: data.title,
            description: data.description,
        },
    });
    const questionsData = data.questions.map((question) => {
        return { ...question, quizId: quiz.id };
    });
    await prisma.question.createMany({
        data: questionsData,
    });
}
async function getAllQuizzes() {
    return await prisma.quiz.findMany({ include: { questions: true } });
}
async function getQuizById(id) {
    return await prisma.quiz.findUnique({
        where: { id },
        include: { questions: true },
    });
}
async function deleteQuiz(id) {
    await prisma.question.deleteMany({ where: { quizId: id } });
    await prisma.quiz.delete({ where: { id } });
}
export { createQuiz, getAllQuizzes, getQuizById, deleteQuiz };
