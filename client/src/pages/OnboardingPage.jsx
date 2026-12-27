import {
  CameraIcon,
  Loader2,
  Loader2Icon,
  MapPinIcon,
  ShipWheelIcon,
  ShuffleIcon,
} from "lucide-react";
import { useState } from "react";
import {useQueryClient } from "@tanstack/react-query";
import PageLoader from "./../components/PageLoader";
import { LANGUAGES } from "../../constants";
import useAuth from "../hooks/useAuth.js";
import { useOnBoarding } from "../hooks/useOnBoarding.js";

const OnboardingPage = () => {
  const {data, isLoading, isSuccess} = useAuth();
  

  if (isLoading) return <PageLoader />;
  // console.log(data);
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

  const { mutationData, mutate: onBoardingMutate, isPending} = useOnBoarding();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // console.log(onboardingData);
    onBoardingMutate(onboardingData);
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
