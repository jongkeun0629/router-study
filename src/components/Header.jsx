import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-purple-200 flex justify-between items-center px-20">
      <h1>logo</h1>
      <nav className="flex gap-4">
        <Link className="bg-red-200 px-4 py-2 rounded" to="/">
          홈
        </Link>
        <Link className="bg-blue-200 px-4 py-2 rounded" to="/about">
          소개
        </Link>
        <Link className="bg-orange-200 px-4 py-2 rounded" to="/users">
          Users
        </Link>
      </nav>
    </header>
  );
};

export default Header;
