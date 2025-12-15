import { Link } from "react-router-dom";
import HomeIcon from "../../assets/icons/home.svg";
import NotificationIcon from "../../assets/icons/notification.svg";
import DefaultAvatar from "../../assets/images/avatars/avatar_1.png";
import LogoIcon from "../../assets/images/logo.svg";
import { useAuth } from "../../hooks/useAuth";
import { useProfile } from "../../hooks/useProfile";
import { Logout } from "../auth/Logout";

const Header = () => {
  const { auth } = useAuth();

  const { state } = useProfile();

  const user = state?.user ?? auth.user;
  return (
    <nav className="sticky top-0 z-50 border-b border-[#3F3F3F] bg-[#1E1F24] py-4">
      <div className="container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <Link to="/">
          <img
            className="max-w-[100px] rounded-full lg:max-w-[130px]"
            src={LogoIcon}
          />
        </Link>

        <div className="flex  items-center space-x-4">
          <Link to="/" className="btn-primary">
            <img className="h-6 w-6 rounded-full" src={HomeIcon} alt="Home" />
            Home
          </Link>
          <button className="icon-btn">
            <img src={NotificationIcon} alt="Notification" />
          </button>

          <Logout />

          <Link to="/me" className="flex-center ml-8! gap-3">
            <span className="text-lg font-medium lg:text-xl">
              {user.firstName} {""} {user.lastName}
            </span>
            <img
              className="max-h-8 max-w-8 rounded-full lg:h-[44px] object-cover lg:w-[44px]"
              src={
                user?.avatar
                  ? `${import.meta.env.VITE_SERVER_BASE_URL}/${user?.avatar}`
                  : DefaultAvatar
              }
              alt=""
            />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;
