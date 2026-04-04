import { useLoaderData, useNavigate } from "react-router";
import "./PostDetails.css";

const PostDetails = () => {
  const post = useLoaderData();
  const { userId, title } = post;

  const navigate = useNavigate();
  return (
    <div className="post-details">
      <h3>UserId:{userId}</h3>
      <p>Title:{title}</p>

      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
};

export default PostDetails;
