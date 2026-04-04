import { Link } from "react-router";

const Post = ({ post }) => {
  const { id, body, title } = post;
  return (
    <div className="posts-style">
      <h2>{title}</h2>
      <p>
        <small>{body}</small>
      </p>
      <Link to={`/posts/${id}`}>PostDetails</Link>
    </div>
  );
};

export default Post;
