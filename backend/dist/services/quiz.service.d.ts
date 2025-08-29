type Question = {
    questionType: "oneAns" | "multiAns" | "TF" | "text";
    questionText: string;
    options: string[];
    answer: string[];
};
declare function createQuiz(data: {
    title: string;
    description: string;
    questions: Question[];
}): Promise<void>;
declare function getAllQuizzes(): Promise<({
    questions: {
        id: number;
        answer: string[];
        options: string[];
        questionType: import("prisma/index.js").$Enums.QuestionType;
        questionText: string;
        quizId: number;
    }[];
} & {
    id: number;
    title: string;
    description: string;
})[]>;
declare function getQuizById(id: number): Promise<({
    questions: {
        id: number;
        answer: string[];
        options: string[];
        questionType: import("prisma/index.js").$Enums.QuestionType;
        questionText: string;
        quizId: number;
    }[];
} & {
    id: number;
    title: string;
    description: string;
}) | null>;
declare function deleteQuiz(id: number): Promise<void>;
export { createQuiz, getAllQuizzes, getQuizById, deleteQuiz };
