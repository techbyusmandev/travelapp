import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import { AuthContext } from "../Context/userAuthContent";

export default function DashboardLayout() {
  const { isLoggedIn } = AuthContext();
  const navigate = useNavigate();
  console.log(isLoggedIn);

  useEffect(() => {
    if (!isLoggedIn) navigate("/login");
  }, [navigate, isLoggedIn]);

  return (
    isLoggedIn && (
      <div className="font-primary">
        <div className="mt-10"></div>
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-3">
            <Navbar />
          </div>
          <main className="col-span-9 pt-4 pr-4">{<Outlet />}</main>
        </div>
      </div>
    )
  );
}
