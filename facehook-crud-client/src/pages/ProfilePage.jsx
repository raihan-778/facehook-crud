import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import useAxios from "../hooks/useAxios";

export const ProfilePage = () => {
  const [user, setUser] = useState({});

  const [post, setPost] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { auth } = useAuth();
  const { api } = useAxios();

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const response = await api.get(
          `${import.meta.env.VITE_SERVER_BASE_URL}/profile/${auth?.user?.id}`
        );
        if (response.status === 200) {
          console.log("profile", response.data);
          // const { user, posts } = response.data;
          setPost(response?.data?.posts);
          setUser(response?.data?.user);
        }
      } catch (error) {
        console.log(error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return <div>Fatching profile data</div>;
  }

  return (
    <div>
      {user?.firstName}
      <p>you have {post.length} posts</p>
    </div>
  );
};
