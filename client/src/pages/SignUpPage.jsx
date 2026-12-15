import React, { useState } from 'react'
import {Loader2, ShipWheelIcon} from "lucide-react";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import {Link, Navigate, useNavigate} from "react-router-dom";
import toast from 'react-hot-toast';
import signUpPageImg from '../assets/signUpPageImg.png';


const SignUpPage = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [registerUserData, setRegisterUserData] = useState({
    name: "",
    email: "",
    password: ""
  });


  const handleOnChange = (e)=>{
    setRegisterUserData({
      ...registerUserData,
      [e.target.name]: e.target.value,
    });
  }



  const registerUser = async (userData)=>{
    const response = await axios.post("http://localhost:3000/api/auth/register", userData);
    return response.data;
  }

  const {mutate, data, isSuccess, isError, isPending, error} = useMutation({
    mutationFn: registerUser,
    onSuccess: (response)=>{
      console.log(response.message);
      toast.success(
        response.message || `${response.user.fullName} sucessfully registered`,
      );
      navigate("/login");
    },
    
    onError: (err)=>{
      console.log(err.response?.data?.message);
      toast.error(err.response?.data?.message || "Can not registered");
    }
  })

  // const mutation = useMutation({
  //   // mutationKey: userData,
  //   mutationFn: registerUser,
  //   onSuccess: ()=>{
  //     queryClient.invalidateQueries({queryKey: [users]});
  //   },
  //   onError:(error)=>{
  //     console.error("Error registering user", error.message);
  //   }
  // })

  const handleOnSubmit = (e)=>{
    e.preventDefault();
    console.log("@Register user data from FE", registerUserData);

    mutate(registerUserData);
    setRegisterUserData({
      ...registerUserData,
      name: "",
      email: "",
      password: "",
    });
  }

  // if(isSuccess){
  //   console.log("@issuccess message", data.message);
  // }

  // if(isError){
  //   console.log(error.message);  // error.response.data.message
  // }

  return (
    <div
      className="h-screen flex items-center p-4 sm:p-6 md:p-8"
      data-theme="forest"
    >
      <div className="border border-primary/25 flex flex-col lg:flex-row w-4xl max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden">
        {/* Left Side */}
        <div className="w-full lg:w-1/2 p-4 sm:p-4 flex flex-col justify-start items-center">
          {/* LOGO */}
          <div className="mb-4 flex items-center justify-center gap-2">
            <ShipWheelIcon className="size-9 text-primary" />
            <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
              Streamify
            </span>
          </div>

          {/* signup form */}
          <div className="w-full">
            <form action="" onSubmit={handleOnSubmit}>
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-semibold">Create an Account</h2>
                  <p className="text-sm opacity-70">
                    Join Streamify and start learning adventure!
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="form-control w-full">
                    <label htmlFor="" className="label">
                      <span className="label-text">Full Name</span>
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="input input-bordered w-full"
                      name="name"
                      value={registerUserData.name}
                      onChange={handleOnChange}
                    />
                  </div>
                  <div className="form-control w-full">
                    <label htmlFor="" className="label">
                      <span className="label-text">Email</span>
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="input input-bordered w-full"
                      name="email"
                      value={registerUserData.email}
                      onChange={handleOnChange}
                    />
                  </div>
                  <div className="form-control w-full">
                    <label htmlFor="" className="label">
                      <span className="label-text">Password</span>
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="input input-bordered w-full"
                      name="password"
                      value={registerUserData.password}
                      onChange={handleOnChange}
                    />
                    <p className="text-xs opacity-70 mt-1">
                      Password must be 6 characters long
                    </p>
                  </div>

                  <div className="form-control">
                    <label
                      htmlFor=""
                      className="label cursor-pointer justify-start gap-2"
                    >
                      <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        required
                      />
                      <span className="text-xs leading-tight">
                        I agree to the {""}
                        <span className="text-primary hover:underline">
                          Terms of Services
                        </span>{" "}
                        and{" "}
                        <span className="text-primary hover:underline">
                          Privacy Policy
                        </span>
                      </span>
                    </label>
                  </div>
                </div>

                <button
                  className="btn btn-primary w-full"
                  type="submit"
                  name="submitBtn"
                >
                  {isPending ? (
                    <>
                      <div className="flex gap-2 justify-center items-center">
                        <span className="animate-spin text-gray-100">
                          <Loader2 />
                        </span>
                        <span className="text-gray-100">Please wait</span>
                      </div>
                    </>
                  ) : (
                    <span>Create Account</span>
                  )}
                </button>

                <div className="text-center mt-4">
                  <p className="text-sm">
                    Already have an account?
                    <Link
                      to={"/login"}
                      className="text-primary hover:underline ml-1"
                    >
                      SignIn
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Right side */}
        <div className="hidden lg:flex w-full lg:w-1/2 bg-primary/10 items-center justify-center">
          <div className="max-w-md p-8">
            {/* illustration */}
            <div className="relative aspect-square max-w-sm mx-auto">
              <img src={signUpPageImg} alt="" className="w-full h-full" />
            </div>

            <div className="text-center space-y-3 mt-6">
              <h2>Connect with language partners worldwide</h2>
              <p className="opacity-70">
                Prractice conversation, make friends, and improve your language
                skills together
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage
