import { getAllQuizzes, deleteQuiz } from "./services/quiz.service.js";
// createQuiz({
//   title: "Sample Quiz",
//   description: "This is a sample quiz description.",
//   questions: [
//     {
//       questionType: "oneAns",
//       questionText: "What is the capital of France?",
//       options: ["Berlin", "Madrid", "Paris", "Rome"],
//       answer: ["Paris"],
//     },
//     {
//       questionType: "multiAns",
//       questionText: "Select the prime numbers.",
//       options: ["2", "3", "4", "5"],
//       answer: ["2", "3", "5"],
//     },
//     {
//       questionType: "TF",
//       questionText: "The sky is blue.",
//       options: ["True", "False"],
//       answer: ["True"],
//     },
//   ],
// }).then(() => console.log("Quiz created"));
deleteQuiz(2);

console.log(await getAllQuizzes());
