import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostComment } from "./PostComment";
import { PostHeader } from "./PostHeader";

export const PostCard = ({ post }) => {
  return (
    <article className="card mt-6 lg:mt-8">
      <PostHeader post={post} />
      <PostBody poster={post?.image} post={post} />
      <PostActions postId={post?.id} commentCount={post?.comments.length} />
      <PostComment post={post} />
    </article>
  );
};
