import { Header } from "../components/common/Header";
import { useAuth } from "../hooks/useAuth";

export const HomePage = () => {
  const { auth } = useAuth();

  console.log("auth", auth);
  return (
    <div>
      <Header />
      <p>HomePage</p>
    </div>
  );
};
