import { useOutletContext } from "react-router-dom";

const About = () => {
  const { user } = useOutletContext();
  return (
    <div className="bg-blue-200 min-h-screen flex flex-col gap-4 justify-center items-center">
      About
      {user && <p>{user}</p>}
    </div>
  );
};

export default About;
