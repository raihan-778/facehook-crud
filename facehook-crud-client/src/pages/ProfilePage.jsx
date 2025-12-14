import { useEffect } from "react";
import { actions } from "../actions";
import { MyPost } from "../components/posts/MyPost";
import { ProfileInfo } from "../components/profile/ProfileInfo";
import { useAuth } from "../hooks/useAuth";
import useAxios from "../hooks/useAxios";
import { useProfile } from "../hooks/useProfile";

export const ProfilePage = () => {
  const { state, dispatch } = useProfile();

  const { auth } = useAuth();
  const { api } = useAxios();

  useEffect(() => {
    const fetchProfile = async () => {
      dispatch({ type: actions.profile.DATA_FETCHING });

      try {
        const response = await api.get(
          `${import.meta.env.VITE_SERVER_BASE_URL}/profile/${auth?.user?.id}`
        );
        if (response?.status === 200) {
          console.log("profile", response.data);
          // const { user, posts } = response.data;
          dispatch({ type: actions.profile.DATA_FETCHED, data: response.data });
        }
      } catch (error) {
        console.log(error);
        dispatch({
          type: actions.profile.DATA_FETCH_ERROR,
          error: error.message,
        });
      }
    };
    fetchProfile();
  }, []);

  if (state?.loading) {
    return <div>Fatching profile data</div>;
  }

  return (
    <>
      {" "}
      <main className="mx-auto max-w-[1020px] py-8">
        <div className="container">
          <ProfileInfo />
          <MyPost />

          <p>you have {state?.posts.length} posts</p>
        </div>
      </main>
    </>
  );
};
