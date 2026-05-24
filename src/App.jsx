import "./App.css";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import { Routes, Route } from "react-router-dom";
import CreatePost from "./Components/CreatePost";
import PostList from "./Components/PostList";
import { useState, useEffect } from "react";
import EmptyMessage from "./Components/EmptyMessage";
import LoadingSpinner from "./Components/LoadingSpinner";
import { useContext } from "react";
import { SocialMediaContext } from "./Store/social-media.store";

function App() {
  const { posts } = useContext(SocialMediaContext);

  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFetching(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <div className="app-layout">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                fetching ? (
                  <LoadingSpinner />
                ) : posts.length === 0 ? (
                  <EmptyMessage />
                ) : (
                  <PostList />
                )
              }
            />
            <Route path="/create-post" element={<CreatePost />} />
          </Routes>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default App;
