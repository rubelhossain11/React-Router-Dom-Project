import { use } from "react";

const UserDetails2 = ({ userPromise }) => {
  const user = use(userPromise);
  const{name,username,email}=user
  return (
    <div>
      <h4>{name}</h4>
      <p>{username}</p>
      <small>{email}</small>
    </div>
  );
};

export default UserDetails2;
