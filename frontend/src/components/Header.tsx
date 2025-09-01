import { Link, Outlet } from "react-router-dom";
import "../styles/Header.scss";
export default function Header() {
  return (
    <>
      <header className="header">
        <Link to="/" className=" button button-home header__button">
          Home
        </Link>
        <Link to="/addquiz" className="button header__button">
          Add Quiz
        </Link>
      </header>
      <Outlet />
    </>
  );
}
