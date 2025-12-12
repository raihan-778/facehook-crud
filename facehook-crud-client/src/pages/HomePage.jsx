import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export const HomePage = () => {
  const { auth } = useAuth();

  console.log("auth", auth);
  return (
    <div>
      <p>HomePage</p>
      <Link to="/me"> Go To my Profile</Link>
    </div>
  );
};
