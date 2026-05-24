import { useContext } from "react";
import styles from "./Post.module.css";
import { SocialMediaContext } from "../Store/social-media.store";
const Post = ({ post }) => {
  const { deletePost } = useContext(SocialMediaContext);
  return (
    <div className={`card ${styles["post-card"]}`}>
      <button
        type="button"
        className={`btn-close ${styles["delete-btn"]}`}
        aria-label="Close"
        onClick={() => deletePost(post.id)}
      ></button>
      <div className="card-body">
        <h5 className="card-title">{post.title}</h5>
        <p className="card-text">{post.content}</p>
        {post.tags.map((tag, index) => (
          <span key={index} className={styles.tags}>
            {tag}
          </span>
        ))}

        <p className={styles.reaction}>
          This post has been reacted by {post.reactions} people
        </p>
      </div>
    </div>
  );
};

export default Post;
