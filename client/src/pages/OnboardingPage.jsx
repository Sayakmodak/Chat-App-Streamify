// import { CameraIcon, MapPinIcon, ShipWheelIcon, ShuffleIcon } from "lucide-react";
// import React from "react";

// const OnboardingPage = () => {
//   return (
//     <div className="bg-base-100 flex items-center justify-center p-4 min-h-screen">
//       <div className="card bg-base-200 w-162.5 max-w-3xl shadow-xl">
//         <div className="card-body p-6 sm:p-8 h-auto">
//           <h1 className="text-3xl sm:text-2xl font-bold text-center mb-6">
//             Complete Your Profile
//           </h1>

//           <form action="" className="space-y-6">
//             {/* Profile Pic container */}
//             <div className="flex flex-col items-center justify-center space-y-4">
//               {/* Image Preview */}
//               <div className="size-32 rounded-full bg-base-300 overflow-hidden">
//                 {false ? (
//                   <img
//                     src=""
//                     alt="formStateImg"
//                     className="w-full h-full object-cover"
//                   />
//                 ) : (
//                   <div className="flex items-center justify-center h-full">
//                     <CameraIcon className="size-12 text-base-content opacity-40" />
//                   </div>
//                 )}
//               </div>

//               {/* Generate Random Avatar */}
//               <div className="flex items-center gap-2">
//                 <button type="button" className="btn  btn-accent">
//                   <ShuffleIcon className="size-4 mr-2" />
//                   Generate Random Avatar
//                 </button>
//               </div>
//             </div>
//             {/* Full name */}
//             <div className="form-control">
//               <label htmlFor="" className="label">
//                 <span className="label-text">Full Name</span>
//               </label>
//               <input
//                 type="text"
//                 name="fullName"
//                 className="input input-bordered w-full rounded-full"
//                 placeholder="Your full name"
//               />
//             </div>

//             {/* Bio */}
//             <div className="form-control">
//               <div className="flex items-center">
//               <label htmlFor="" className="label">
//                 <span className="label-text">Bio</span>
//               </label>
//               </div>

//               <div className="flex">
//               <textarea
//                 type="text"
//                 name="bio"
//                 className="textarea textarea-bordered h-24 w-full rounded-3xl"
//                 placeholder="Tell others about yourself and your language goals"
//                 />
//                 </div>
//             </div>

//             {/* LANGUAGES */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {/* NATIVE LANGUAGE */}
//               <div className="form-control">
//                 <label className="label">
//                   <span className="label-text">Native Language</span>
//                 </label>
//                 <select
//                   name="nativeLanguage"
//                   className="select select-bordered w-full rounded-full"
//                 >
//                   <option value="">Select your native language</option>
//                 </select>
//               </div>
//               {/* LEARNING LANGUAGE */}
//               <div className="form-control">
//                 <label className="label">
//                   <span className="label-text">Learning Language</span>
//                 </label>
//                 <select
//                   name="learningLanguage"
//                   className="select select-bordered w-full rounded-full"
//                 >
//                   <option value="">Select language you're learning</option>
//                 </select>
//               </div>
//             </div>

//             {/* Location */}
//             <div className="form-control">
//               <label className="label">
//                 <span className="label-text">Location</span>
//               </label>
//               <div className="relative">
//                 <MapPinIcon className="absolute top-1/2 transform -translate-y-1/2 left-3 size-5 text-base-content opacity-70" />
//                 <input
//                   type="text"
//                   name="location"
//                   className="input input-bordered w-full pl-10 rounded-full"
//                   placeholder="City, Country"
//                 />
//               </div>
//             </div>

//             {/* SUBMIT BUTTON */}
//             <button
//               className="btn btn-primary w-full rounded-full"
//               type="submit"
//             >
//               <>
//                 <ShipWheelIcon className="size-5 mr-2" />
//                 Complete Onboarding
//               </>
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OnboardingPage;

import {
  CameraIcon,
  Loader2,
  Loader2Icon,
  MapPinIcon,
  ShipWheelIcon,
  ShuffleIcon,
} from "lucide-react";
import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "./../lib/api";
import PageLoader from "./../components/PageLoader";
import { LANGUAGES } from "../../constants";
import { toast } from "react-hot-toast";

const OnboardingPage = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      const response = await api.get("/auth/me");
      return response.data;
    },
  });

  if (isLoading) return <PageLoader />;
  console.log(data);
  // console.log(data.user.profilePic);

  const [onboardingData, setOnBoardingData] = useState({
    name: data.user.fullName || "",
    bio: data.user.bio || "",
    learningLanguage: data.user.learningLanguage || "",
    nativeLanguage: data.user.nativeLanguage || "",
    location: data.user.location || "",
    profilePic: data.user.profilePic || "",
  });

  const handleOnChange = (e) => {
    setOnBoardingData({
      ...onboardingData,
      [e.target.name]: e.target.value,
    });
  };

  const {
    data: mutationData,
    mutate,
    isPending,
    isSuccess: mutationSuccess,
    isError: mutationError,
  } = useMutation({
    mutationFn: async (userData) => {
      const response = await api.post("/auth/onboarding", userData);
      return response.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success(mutationData?.message || "Onboarding done", {
        duration: 2000,
      });
    },

    onError: (err) => {
      toast.error(
        err.response?.data?.message ||
          "Something went wrong from onboarding mutation",
        {
          duration: 2000,
        },
      );
    },
  });
  // console.log(mutationData);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // console.log(onboardingData);
    mutate(onboardingData);
  };

  /*const handleAvatarGenerator = ()=>{
    const randomNumber = Math.floor(Math.random() * 100) +1;
    const randomAvatar = `https://api.dicebear.com/11.x/adventurer/svg?seed=${randomNumber}`;
    console.log(randomAvatar);

    setOnBoardingData({
      ...onboardingData, profilePic: randomAvatar
    })
  }*/

  return (
    <div className="bg-base-100 min-h-screen flex items-center justify-center p-4">
      {/* Main Card */}
      <div className="card bg-base-200 w-full max-w-md shadow-xl">
        <div className="card-body p-5 sm:p-6">
          {/* Heading */}
          <h1 className="text-xl font-bold text-center mb-3">
            Complete Your Profile
          </h1>

          <form className="space-y-3" onSubmit={handleFormSubmit}>
            {/* Profile Picture */}
            <div className="flex flex-col items-center justify-center gap-3">
              {/* Image Preview */}
              <div className="size-20 rounded-full bg-base-300 overflow-hidden">
                {data.user.profilePic ? (
                  <img
                    src={data.user.profilePic}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <CameraIcon className="size-9 text-base-content opacity-40" />
                  </div>
                )}
              </div>

              {/* Generate Random Avatar */}
              {/* <button
                type="button"
                className="btn btn-accent btn-sm"
                onClick={handleAvatarGenerator}
              >
                <ShuffleIcon className="size-4" />
                Generate Random Avatar
              </button> */}
            </div>

            {/* Full Name */}
            <div className="form-control">
              <label className="label py-1">
                <span className="label-text text-xs">Full Name</span>
              </label>

              <input
                type="text"
                name="name"
                className="input input-bordered input-sm w-full rounded-full"
                placeholder="Your full name"
                value={onboardingData.name}
                onChange={handleOnChange}
              />
            </div>

            {/* Bio */}
            <div className="form-control">
              <label className="label py-1">
                <span className="label-text text-xs">Bio</span>
              </label>

              <textarea
                name="bio"
                className="textarea textarea-bordered textarea-sm rounded-2xl h-14 w-full"
                placeholder="Tell others about yourself and your language goals"
                value={onboardingData.bio}
                onChange={handleOnChange}
              />
            </div>

            {/* Languages */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Native Language */}
              <div className="form-control">
                <label className="label py-1">
                  <span className="label-text text-xs">Native Language</span>
                </label>

                <select
                  name="nativeLanguage"
                  className="rounded-full select select-bordered select-sm w-full"
                  value={onboardingData.nativeLanguage}
                  onChange={handleOnChange}
                >
                  <option value="">Select your native language</option>
                  {LANGUAGES.map((elm) => {
                    return (
                      <option value={elm} key={elm}>
                        {elm}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Learning Language */}
              <div className="form-control">
                <label className="label py-1">
                  <span className="label-text text-xs">Learning Language</span>
                </label>

                <select
                  name="learningLanguage"
                  value={onboardingData.learningLanguage}
                  onChange={handleOnChange}
                  className="rounded-full select select-bordered select-sm w-full"
                >
                  <option value="">Select language you're learning</option>
                  {LANGUAGES.map((elm) => {
                    return (
                      <option value={elm} key={elm}>
                        {elm}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>

            {/* Location */}
            <div className="form-control">
              <label className="label py-1">
                <span className="label-text text-xs">Location</span>
              </label>

              <div className="relative">
                <MapPinIcon className="absolute top-1/2 -translate-y-1/2 left-3 size-4 text-base-content opacity-70" />

                <input
                  type="text"
                  name="location"
                  className="rounded-full input input-bordered input-sm w-full pl-9"
                  placeholder="City, Country"
                  value={onboardingData.location}
                  onChange={handleOnChange}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              className="rounded-full btn btn-primary btn-sm w-full"
              type="submit"
              disabled={isPending}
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
                <>
                  <ShipWheelIcon className="size-4" />
                  Complete Onboarding
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
