import React from 'react'
import { Link, useLocation, useNavigation } from 'react-router-dom';
import { BellIcon, LogOutIcon, ShipWheelIcon } from 'lucide-react';
import useAuth from './../hooks/useAuth';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';
import toast from 'react-hot-toast';
import useLogout from '../hooks/useLogout';
import ThemeSelector from './ThemeSelectorDropDown';

const Navbar = () => {
  const location = useLocation();
  const path = location.pathname;
  const isChatPage = path.startsWith("/chat");

  const {mutate} = useLogout();
  // const queryClient = useQueryClient();

  const { data, isLoading } = useAuth();
  // console.log(data);

  // const {
  //   data: mutationData,
  //   mutate,
  //   isSuccess,
  //   isPending,
  // } = useMutation({
  //   mutationFn: async () => {
  //     const response = await api.post("/auth/logout");
  //     return response.data;
  //   },

  //   onSuccess: (res) => {
  //     // console.log(res);
  //     queryClient.invalidateQueries({queryKey: ["authUser"]});
  //     toast.success(res.message || "Logged out from FE");
  //     navigate("/login");
  //   },

  //   onError: (err)=>{
  //     toast.error(err.response?.data?.message || "Some went wrong");
  //   }
  // });

  const handleOnClick = ()=>{
    mutate();
  }

  return (
    <nav className="bg-base-200 border-b border-base-300 sticky top-0 z-30 h-16 flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-end w-full">
          {/* LOGO - ONLY IN THE CHAT PAGE */}
          {isChatPage && (
            <div className="pl-5">
              <Link to="/" className="flex items-center gap-2.5">
                <ShipWheelIcon className="size-9 text-primary" />
                <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary  tracking-wider">
                  Streamify
                </span>
              </Link>
            </div>
          )}

          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            <Link to={"/notifications"}>
              <button className="btn btn-ghost btn-circle">
                <BellIcon className="h-6 w-6 text-base-content opacity-70" />
              </button>
            </Link>
          </div>

          {/* TODO */}
          <ThemeSelector />

          <div className="avatar">
            <div className="w-9 rounded-full">
              <img
                src={data?.user?.profilePic}
                alt="User Avatar"
                rel="noreferrer"
              />
            </div>
          </div>

          {/* Logout button */}
          <button className="btn btn-ghost btn-circle" onClick={handleOnClick}>
            <LogOutIcon className="h-6 w-6 text-base-content opacity-70" />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar
