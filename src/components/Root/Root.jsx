import { Outlet, useNavigation } from "react-router";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import "./Root.css";

const Root = () => {
  const navigation = useNavigation();
  // const isNavigating = Boolean(navigation.location);
  const isNavigating = navigation.state === "loading";

  return (
    <div className="container">
      <Header></Header>
      {isNavigating && <span>Loading.......</span>}
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Root;
