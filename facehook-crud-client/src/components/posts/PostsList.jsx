import { PostCard } from "./PostCard";

export const PostsList = ({ posts }) => {
  return (
    <div>
      {posts && posts.map((post) => <PostCard key={post.id} post={post} />)}
    </div>
  );
};
