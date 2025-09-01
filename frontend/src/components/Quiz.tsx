import axios from "axios";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/Quiz.scss";

export default function Quiz() {
  const { id } = useParams();
  const [data, setData] = useState({
    title: "",
    description: "",
    questions: [],
  });
  async function fetchQuiz() {
    try {
      const res = await axios.get(`http://localhost:3000/quizzes/${id}`);
      setData(res.data);
    } catch (err) {
      console.error("Error fetching quiz:", err);
    }
  }
  useEffect(() => {
    fetchQuiz();
  });

  type TQuestionType = "oneAns" | "multiAns" | "TF" | "text";

  function renderQuestions(questionsType: TQuestionType, option: []) {
    console.log(option);
    switch (questionsType) {
      case "oneAns":
        return <div></div>;
      case "multiAns":
        return <div>multiAns</div>;
      case "TF":
        return (
          <div>
            <button>True</button>
            <button>False</button>
          </div>
        );
      case "text":
        return <textarea placeholder="Your answer" />;
      default:
        return <div>Default</div>;
    }
  }

  return (
    <div className="quiz">
      <h3>{data.title}</h3>
      {data.questions.map(
        (q: { questionText: string; questionType: string; options: [] }) => (
          <div className="quiz__question">
            <h3>{q.questionText}</h3>
            {renderQuestions(q.questionType as TQuestionType, q.options)}
          </div>
        )
      )}
    </div>
  );
}
