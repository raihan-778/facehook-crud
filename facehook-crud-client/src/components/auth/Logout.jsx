import { useNavigate } from "react-router-dom";
import LogOutIcon from "../../assets/icons/logout.svg";

export const Logout = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div>
      {" "}
      <button onClick={handleLogout} class="icon-btn">
        <img src={LogOutIcon} alt="Logout" />
      </button>
    </div>
  );
};
