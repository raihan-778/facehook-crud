import { Navigate, Outlet } from "react-router-dom";
import Header from "../components/common/Header";
import { useAuth } from "../hooks/useAuth";
import { PostProvider } from "../providers/PostProvider";
import ProfileProvider from "../providers/ProfileProvider";

export const PrivateRoute = () => {
  const { auth } = useAuth();

  console.log("USer", auth);

  console.log(auth.email);
  return (
    <>
      {auth.authToken ? (
        <PostProvider>
          <ProfileProvider>
            {" "}
            {/* This is very important replacement of a provieder like profielProvider you must this why is should not palced in app like other component */}
            <Header />
            <main className="mx-auto max-w-[1020px] py-8">
              <div className="container">
                <Outlet />
              </div>
            </main>
          </ProfileProvider>
        </PostProvider>
      ) : (
        <Navigate to="/login" />
      )}
    </>
  );
};
