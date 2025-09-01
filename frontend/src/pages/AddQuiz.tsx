import "../styles/QuestionBoard.scss";
import { useState } from "react";

export default function AddQuiz() {
  const [questionType, setQuestionType] = useState("oneAns");

  function addQuestions() {
    switch (questionType) {
      case "oneAns":
        return <></>;
      case "multiAns":
        return (
          <>
            <input
              type="text"
              name="questionName"
              id=""
              placeholder="Enter question "
            />

            <div></div>
          </>
        );
      case "TF":
        return (
          <>
            <input
              type="text"
              name="questionName"
              id=""
              placeholder="Enter question "
            />
            <div>
              <input type="radio" name="TF" id="TF/t" />
              <label htmlFor="TF/t">True</label>
              <br />
              <input type="radio" name="TF" id="TF/f" />
              <label htmlFor="TF/f">False</label>
              <br />
            </div>
          </>
        );
      case "text":
        return (
          <>
            <input
              type="text"
              name="questionName"
              id=""
              placeholder="Enter question "
            />
            <br />
            <textarea placeholder="Type answer here..." />
          </>
        );
      default:
        return null;
    }
  }

  return (
    <>
      <div className="craft">
        <form
          className="craft__form"
          action="http://localhost:3000/quizzes"
          method="POST"
        >
          <input
            type="text"
            name="quizName"
            id=""
            placeholder="Enter quiz title"
          />
          <textarea placeholder="Enter quiz description" />
          <select
            name="questionType"
            onChange={(e) => setQuestionType(e.target.value)}
          >
            <option value="oneAns">One Answer</option>
            <option value="multiAns">Multiple Answers</option>
            <option value="TF">True/False</option>
            <option value="text">Text</option>
          </select>

          {addQuestions()}
          <button className="craft__button" type="submit">
            Send Quiz
          </button>
        </form>
      </div>
    </>
  );
}

// type TQuiz = {
//   title: string;
//   description: string;
//   questions: TQuestion[];
// };

// type TQuestion = {
//   questionType: "oneAns" | "multiAns" | "TF" | "text";
//   questionText: string;
//   options: string[];
//   answer: string[] ;
// };

// <form className="craft__form">
//             <input
//               type="text"
//               name="quizName"
//               id=""
//               placeholder="Enter quiz title"
//             />

//             <textarea placeholder="Enter quiz description" />
//             <button className="craft__sendbtn">Send Quiz</button>
//           </form>
//         </div>
//         <div className="craft__table table">
//           <form className="table__form">
//             <select
//               name="questionType"
//               onChange={(e) => setQuestionType(e.target.value)}
//             >
//               <option value="oneAns">One Answer</option>
//               <option value="multiAns">Multiple Answers</option>
//               <option value="TF">True/False</option>
//               <option value="text">Text</option>
//             </select>

//             {addQuestions()}

//             <button className="table__button " type="button" onClick={test}>
//               Submit
//             </button>
//           </form>
