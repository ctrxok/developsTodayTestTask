import prisma from "../config/db.config.js";

type Question = {
  questionType: "oneAns" | "multiAns" | "TF" | "text";
  questionText: string;
  options: string[];
  answer: string[];
};

async function createQuiz(data: {
  title: string;
  description: string;
  questions: Question[];
}) {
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

async function getQuizById(id: number) {
  return await prisma.quiz.findUnique({
    where: { id },
    include: { questions: true },
  });
}

async function deleteQuiz(id: number) {
  await prisma.question.deleteMany({ where: { quizId: id } });
  await prisma.quiz.delete({ where: { id } });
}

export { createQuiz, getAllQuizzes, getQuizById, deleteQuiz };
