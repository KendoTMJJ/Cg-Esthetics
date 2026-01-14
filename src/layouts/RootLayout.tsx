import { Outlet, useLocation } from "react-router";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
import Banner from "../components/home/Banner";

const RootLayout = () => {
  const { pathname } = useLocation();
  return (
    <div className="h-screen flex flex-col font-montserrat">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>

      <div className="flex-1 pt-16">
        {pathname === "/" && <Banner />}
        <main>
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default RootLayout;
