import { useContext } from "react";
import Post from "./Post";
import { SocialMediaContext } from "../Store/social-media.store";
const PostList = () => {
  const { posts } = useContext(SocialMediaContext);
  return posts.map((post) => <Post key={post.id} post={post} />);
};

export default PostList;
