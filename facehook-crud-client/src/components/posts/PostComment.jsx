import CommentInputIcon from "../../assets/images/avatars/avatar_1.png";
import { useAvatar } from "../../hooks/useAvatar";
import PostCommentList from "./PostCommentList";

export const PostComment = ({ post }) => {
  console.log("Comment", post);
  const { avaterUrl } = useAvatar(post);

  return (
    <div>
      {/*-- comment input box -*/}
      <div className="flex-center mb-3 gap-2 lg:gap-4">
        <img
          className="max-w-7 max-h-7 rounded-full lg:max-h-[34px] lg:max-w-[34px]"
          src={avaterUrl ? avaterUrl : CommentInputIcon}
          alt="avatar"
        />

        <div className="flex-1">
          <input
            type="text"
            className="h-8 w-full rounded-full bg-lighterDark px-4 text-xs focus:outline-none sm:h-[38px]"
            name="post"
            id="post"
            placeholder="What's on your mind?"
          />
        </div>
      </div>
      {/*-- comment filter button -*/}
      <div className="mt-4">
        <button className="text-gray-300 max-md:text-sm">All Comment ▾</button>
      </div>
      {/*-- comments -*/}
      <div className="space-y-4 divide-y divide-lighterDark pl-2 lg:pl-3">
        {/*-- single comment -*/}
        <PostCommentList comments={post?.comments} />
        {/*-- single comment ends -*/}
      </div>
      {/*-- comments ends -*/}
    </div>
  );
};
