import { Outlet } from "react-router-dom";
import { Header } from "../components/";

const RootLayout = () => {
  return (
    <main>
      <Header />
      <Outlet />
    </main>
  );
};

export default RootLayout;
