import Footer from "./Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow">
        <Outlet />   {/* This loads the actual page */}
      </div>

      <Footer />    {/* This will show on EVERY page */}
    </div>
  );
}