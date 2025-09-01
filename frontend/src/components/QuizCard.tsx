import "../styles/QuizCard.scss";
import { Link } from "react-router-dom";

export default function QuizCard({
  title = "Default title",
  description = "Description Lorem ipsum dolor sit amet consectetur adipisicing elit. In, ducimus!",
  id = 1,
}: {
  title?: string;
  description?: string;
  id?: number;
}) {
  const des: string = description.slice(0, 60) + "...";

  return (
    <div className="quiz__card">
      <h3 className="card__title">{title}</h3>
      <p className="card__description">{des}</p>
      <Link className="card__link button" to={`/quizes/${id}`}>
        Start
      </Link>
    </div>
  );
}
