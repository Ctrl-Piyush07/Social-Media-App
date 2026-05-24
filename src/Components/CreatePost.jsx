import { useState, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { SocialMediaContext } from "../Store/social-media.store";
const CreatePost = () => {
  const { handleNewPost } = useContext(SocialMediaContext);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const titleElement = useRef();
  const contentElement = useRef();
  const tagsElement = useRef();
  const reactionsElement = useRef();

  const createNewPost = (event) => {
    event.preventDefault();

    const title = titleElement.current.value;
    const content = contentElement.current.value;
    const tags = tagsElement.current.value;
    const reactions = Number(reactionsElement.current.value);

    if (!title.trim() || !content.trim() || !tags.trim() || reactions <= 0) {
      setError("Pls fill all the fields properly!");
      return;
    }

    handleNewPost(title, content, tags, reactions);

    titleElement.current.value = "";
    contentElement.current.value = "";
    tagsElement.current.value = "";
    reactionsElement.current.value = "";
    setError("");
    navigate("/");
  };
  return (
    <form
      className="p-4 border rounded bg-light create-post"
      onSubmit={createNewPost}
    >
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="mb-3">
        <label htmlFor="postTitle" className="form-label">
          Post Title
        </label>
        <input
          type="text"
          className="form-control"
          id="postTitle"
          placeholder="Enter post title"
          ref={titleElement}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="postBody" className="form-label">
          Post Content
        </label>
        <textarea
          className="form-control"
          id="postBody"
          rows="4"
          placeholder="What's on your mind?"
          ref={contentElement}
        ></textarea>
      </div>

      <div className="mb-3">
        <label htmlFor="hashtags" className="form-label">
          Hashtags
        </label>
        <input
          type="text"
          className="form-control"
          id="hashtags"
          placeholder="Enter hashtags separated by commas"
          ref={tagsElement}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="reactions" className="form-label">
          Reactions
        </label>
        <input
          type="number"
          className="form-control"
          id="reactions"
          placeholder="Enter number of reactions"
          ref={reactionsElement}
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Create Post
      </button>
    </form>
  );
};

export default CreatePost;
