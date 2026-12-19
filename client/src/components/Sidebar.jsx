import { BellIcon, HomeIcon, Rss, ShipWheelIcon, Users2Icon } from 'lucide-react';
import { Link, NavLink, useLocation } from "react-router";
import useAuth from '../hooks/useAuth';
import {create} from "zustand";

const useStore = create((set) => ({
  theme: "night",
  change: () => set((state) => ({ theme: (state.theme = "coffee") })),
}));

const Sidebar = () => {
  // const location = useLocation();
  // const currentPath = location.pathname;
  // const {data, isLoading, isSuccess} = useQuery({
  //   queryKey: ["authUser"],
  //   queryFn: async ()=>{
  //     const response = await api.get("/auth/me");
  //     return response.data;
  //   }
  // })

  const {data, isLoading} = useAuth();
  // console.log(data);

  return (
    // <aside className="w-64 bg-base-200 border-r border-base-300 hidden lg:flex flex-col h-screen sticky top-0">
    <aside
      className="w-64 bg-base-200 border-r border-base-300 flex flex-col h-screen sticky top-0"
      // data-theme="forest"
    >
      <div className="p-5 border-b border-base-300">
        <Link className="flex items-center gap-2.5">
          <ShipWheelIcon className="size-9 text-primary" />
          <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
            Streamify
          </span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        <NavLink
          to={"/"}
          className={({ isActive }) =>
            `btn btn-ghost justify-start w-full gap-3 px-3 normal-case ${isActive ? "btn-active" : ""}`
          }
        >
          <HomeIcon className="size-5 text-base-content opacity-70" />
          <span>Home</span>
        </NavLink>

        <NavLink
          to={"/friends"}
          className={({ isActive }) =>
            `btn btn-ghost justify-start w-full gap-3 px-3 normal-case ${isActive ? "btn-active" : ""}`
          }
        >
          <Users2Icon className="size-5 text-base-content opacity-70" />
          <span>Friends</span>
        </NavLink>

        <NavLink
          to={"/notifications"}
          className={({ isActive }) =>
            `btn btn-ghost justify-start w-full gap-3 px-3 normal-case ${isActive ? "btn-active" : ""}`
          }
        >
          <BellIcon className="size-5 text-base-content opacity-70" />
          <span>Notifications</span>
        </NavLink>
      </nav>

      <div className="p-4 border-t border-base-300 mt-auto">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src={data?.user?.profilePic} alt="User Avatar" />
            </div>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm">{data?.user?.fullName}</p>
            <p className="text-xs text-success flex items-center gap-1">
              <span className="size-2 rounded-full bg-success inline-block" />
              Online
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar