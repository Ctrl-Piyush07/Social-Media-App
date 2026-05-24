import { createContext, useReducer } from "react";
import { v4 as uuidv4 } from "uuid";

export const SocialMediaContext = createContext({
  posts: [],
  handleNewPost: () => {},
  deletePost: () => {},
});

const handleSocialReducer = (currentPosts, action) => {
  let newPosts = currentPosts;
  if (action.type === "addPost") {
    newPosts = [
      ...currentPosts,
      {
        id: Date.now(),
        title: action.payload.title,
        content: action.payload.content,
        tags: action.payload.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag !== ""),
        reactions: action.payload.reactions,
      },
    ];
  } else if (action.type === "deletePost") {
    newPosts = currentPosts.filter((post) => post.id !== action.payload.id);
  }
  return newPosts;
};

const SocialMediaContextProvider = ({ children }) => {
  const [posts, dispatchActions] = useReducer(handleSocialReducer, [
    {
      id: uuidv4(),
      title: "Learning React",
      content: "Started building my social media app today.",
      tags: ["react", "learning", "coding"],
      reactions: 12,
    },
    {
      id: uuidv4(),
      title: "Small Progress",
      content: "Routing and form handling are finally making sense.",
      tags: ["progress", "react", "frontend"],
      reactions: 25,
    },
  ]);

  const handleNewPost = (title, content, tags, reactions) => {
    const addPostAction = {
      type: "addPost",
      payload: {
        title,
        content,
        tags,
        reactions,
      },
    };
    dispatchActions(addPostAction);
  };

  const deletePost = (id) => {
    const deletePostAction = {
      type: "deletePost",
      payload: {
        id,
      },
    };
    dispatchActions(deletePostAction);
  };

  return (
    <SocialMediaContext.Provider value={{ posts, handleNewPost, deletePost }}>
      {children}
    </SocialMediaContext.Provider>
  );
};

export default SocialMediaContextProvider;



// 💡 Clean mental model (remember this)

// Think like this:

// createContext → structure / shape
// useReducer (or useState) → actual data