import { useOutletContext } from "react-router-dom";

const Home = () => {
  const { user } = useOutletContext();

  return (
    <div className="bg-red-200 min-h-screen flex flex-col gap-4 justify-center items-center">
      Home
      {user && <p>Hello, {user}</p>}
    </div>
  );
};

export default Home;
