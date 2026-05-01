import { Outlet } from "react-router";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";

const MainLayout = () => {
  return (
    <main className="min-h-screen flex flex-col">
      <SiteHeader />


      <div className="container mx-auto flex-1">
        <Outlet />
      </div>
      <SiteFooter />
    </main>
  );
};

export default MainLayout;
