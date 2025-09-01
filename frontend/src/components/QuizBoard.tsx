import { useEffect, useState } from "react";
import QuizCard from "./QuizCard";
import "../styles/Quiz.scss";
import axios from "axios";

export default function App() {
  const [quizzes, setQuizzes] = useState([]);

  async function fetchData() {
    try {
      const res = await axios.get("http://localhost:3000/quizzes");
      setQuizzes(res.data);
      console.log(res.data);
    } catch (err) {
      console.error("Error fetching quizzes:", err);
    }
  }
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="quiz__board">
      {quizzes.map(
        (quiz: { title: string; description: string; id: number }) => (
          <QuizCard
            key={quiz.id}
            title={quiz.title}
            description={quiz.description}
            id={quiz.id}
          />
        )
      )}
    </div>
  );
}
