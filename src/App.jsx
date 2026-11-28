import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import postsFile from "./data/posts.json";
import SiteLayout from "./components/SiteLayout.jsx";
import Home from "./pages/Home.jsx";
import Blog from "./pages/Blog.jsx";
import BlogDetails from "./pages/BlogDetails.jsx";
import About from "./pages/About.jsx";
import LegalPage from "./pages/LegalPage.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("الكل");
  const [view, setView] = useState("grid");

 
  useEffect(() => {
    setPosts(postsFile.posts);
  }, []);

  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route
          path="/"
          element={<Home posts={posts} setCategory={setCategory} />}
        />
        <Route
          path="/blog"
          element={
            <Blog
              posts={posts}
              search={search}
              setSearch={setSearch}
              category={category}
              setCategory={setCategory}
              view={view}
              setView={setView}
            />
          }
        />
        <Route path="/blog/:slug" element={<BlogDetails posts={posts} />} />
        <Route path="/about" element={<About posts={posts} />} />
        <Route path="/terms" element={<LegalPage type="terms" />} />
        <Route path="/privacy" element={<LegalPage type="privacy" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
