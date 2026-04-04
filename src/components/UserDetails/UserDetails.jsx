import { useLoaderData, useNavigate } from "react-router";
import "./UserDetails.css";

const UserDetails = () => {
  const user = useLoaderData();
  const { name, email, address, company } = user;

  const navigate = useNavigate();

  // const params = useParams();
  // console.log(params.userId);

  return (
    <div className="user-details">
      <h3>{name}</h3>
      <p>{address?.street}</p>
      <p>
        <small>{email}</small>
      </p>
      <p>{company.name}</p>
      <button onClick={() => navigate(-1)}>Go Back</button>

      
    </div>
  );
};

export default UserDetails;
