import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import "./styles/index.scss";
import QuizBoard from "./components/QuizBoard";
import AddQuiz from "./pages/AddQuiz";
import Quiz from "./components/Quiz";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<QuizBoard />} />
        <Route path="/addquiz" element={<AddQuiz />} />
        <Route path="/quizes/:id" element={<Quiz />} />
      </Routes>
    </>
  );
}
// {
// "title": "qeqwe",
// "description": "qweeeee",
// "questions": [
// {
// "questionType": "oneAns",
// "questionText": "qwe",
// "options": ["qweqw","qweqe"],
// "answer": []
// }
// ]
// }
