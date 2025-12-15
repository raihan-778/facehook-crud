import { useEffect } from "react";
import { actions } from "../actions";
import { PostsList } from "../components/posts/PostsList";
import useAxios from "../hooks/useAxios";

import NewPost from "../components/posts/NewPost";
import usePost from "../hooks/usePost";

export const HomePage = () => {
  const { state, dispatch } = usePost();

  const allPost = state.posts;
  const { api } = useAxios();
  useEffect(() => {
    dispatch({ type: actions.post.DATA_FETCHING });
    const getAllPost = async () => {
      try {
        const response = await api.get(
          `${import.meta.env.VITE_SERVER_BASE_URL}/posts`
        );
        console.log("home", response);

        if (response.status === 200) {
          dispatch({ type: actions.post.DATA_FETCHED, data: response.data });
        }
      } catch (error) {
        dispatch({ type: actions.post.DATA_FETCH_ERROR, error: error.message });
      }
    };
    getAllPost();
  }, []);

  if (state?.loading) {
    return <h1>We are working...</h1>;
  }
  if (state?.error) {
    return <h1>Cant Fatche posts {state?.error?.message}</h1>;
  }

  return (
    <div>
      <NewPost />
      <PostsList posts={allPost} />
      <h1>Post List</h1>
    </div>
  );
};
