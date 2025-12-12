import { useNavigate } from "react-router-dom";
import LogOutIcon from "../../assets/icons/logout.svg";
import { useAuth } from "../../hooks/useAuth";

export const Logout = () => {
  const { auth, setAuth } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    setAuth({});
    console.log(auth);
    navigate("/login");
  };

  return (
    <div>
      {" "}
      <button onClick={handleLogout} className="icon-btn">
        <img src={LogOutIcon} alt="Logout" />
      </button>
    </div>
  );
};
