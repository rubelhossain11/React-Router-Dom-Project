import { use, useState } from "react";
import Post from "../Post/Post";
import "./Post.css";

const Posts = ({ postsPromise }) => {
  const posts = use(postsPromise);

  const [showDetail, setShowDetai] = useState(false);

  return (
    <div>
      <h3>Posts:{posts.length}</h3>
      <button onClick={() => setShowDetai(!showDetail)}>
        {showDetail ? "Hide" : "Show"}Info
      </button>

      <div className="post-grid">
        {posts.map((post) => (
          <Post key={post.id} post={post}></Post>
        ))}
      </div>
    </div>
  );
};

export default Posts;
