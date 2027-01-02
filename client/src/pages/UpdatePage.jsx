import { MailIcon, PlusIcon, SaveIcon, UserIcon } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import PageLoader from './../components/PageLoader';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';
import toast  from 'react-hot-toast';

const UpdatePage = () => {
  const queryClient = useQueryClient();
  const {data, isLoading, isSuccess} = useAuth();
  // console.log(data);
  const [updateUser, setUpdateUser] = useState({
    name:"" || data.user?.fullName,
    email: "" || data.user?.email,
  });

  const [image, setImage] = useState();

  const {data: mutationData,  mutate: updateUserProfile, isPending, isSuccess: mutationIsSuccess} = useMutation({
    mutationFn: async (userData)=>{
      const response = await api.put("/user/updateUser", userData);
      return response.data;
    },

    onSuccess: (data)=>{
      // console.log(mutationData);
      queryClient.invalidateQueries({queryKey: ["authUser"]});
      toast.success(data?.message || "Successfully user updated");
    },

    onError: (err)=>{
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  })

  if(isLoading){
    return <PageLoader />
  }

  const handleOnChange = (e)=>{
    console.log(e.target.value);
    setUpdateUser({
      ...updateUser, [e.target.name] : e.target.value
    })
  }

  const handleImageChange = (e)=>{
    const file = e.target.files?.[0];
    console.log("File is ", file);
    setImage(file);
  }

  const handleOnSubmit = (e)=>{
    e.preventDefault();
    // console.log(updateUser);
    const formData = new FormData();
    formData.append("data", JSON.stringify(updateUser));
    if(image){
      formData.append("avatar", image);
    }
    updateUserProfile(formData);
  }
  
  return (
    <div className="min-h-[85vh] bg-base-200 px-4 py-10">
      <div className="mx-auto max-w-xl">
        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Update Profile</h1>

          <p className="mt-2 text-base-content/60">
            Manage your personal information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="card border border-base-300 bg-base-100 shadow-xl">
          <div className="card-body p-6 sm:p-8">
            <div className="mb-6 flex justify-center">
              {/* Profile Image */}
              <div className="relative h-28 w-28">
                <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-base-300 bg-base-200">
                  {data.user?.profilePic ? (
                    <img
                      src={
                        image
                          ? URL.createObjectURL(image)  // for image preview
                          : data.user?.profilePic
                      }
                      alt="Profile"
                      className="h-full w-full object-cover"
                      name="image"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <UserIcon className="h-14 w-14 text-base-content/50" />
                    </div>
                  )}
                </div>

                {/* Plus icon and file input */}
                <label
                  htmlFor="profile-image"
                  className="absolute bottom-1 right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-4 border-base-100 bg-primary text-primary-content shadow-md transition hover:scale-110"
                  title="Upload profile picture"
                >
                  <PlusIcon className="h-5 w-5" />
                </label>

                <input
                  id="profile-image"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="sr-only"
                  name="image"
                  onChange={handleImageChange}
                />
              </div>
            </div>

            <p className="mb-6 text-center text-sm text-base-content/60">
              Click the + icon to upload your profile picture
            </p>

            <h2 className="mb-6 text-center text-xl font-semibold">
              Personal Information
            </h2>

            <form
              className="space-y-5"
              onSubmit={handleOnSubmit}
              encType="multipart/form-data"
            >
              {/* Full Name */}
              <div>
                <label className="label">
                  <span className="label-text font-medium">Full Name</span>
                </label>

                <label className="input input-bordered flex w-full items-center gap-3">
                  <UserIcon className="h-5 w-5 opacity-60" />

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    className="grow"
                    value={updateUser.name}
                    onChange={handleOnChange}
                    required
                  />
                </label>
              </div>

              {/* Email */}
              <div>
                <label className="label">
                  <span className="label-text font-medium">Email Address</span>
                </label>

                <label className="input input-bordered flex w-full items-center gap-3">
                  <MailIcon className="h-5 w-5 opacity-60" />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="grow"
                    value={updateUser.email}
                    onChange={handleOnChange}
                    required
                  />
                </label>
              </div>

              {/* Save Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="btn btn-primary w-full"
                  disabled={isPending}
                >
                  {isPending ? (
                    <>
                      <span className="loading loading-spinner loading-sm" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <SaveIcon className="h-5 w-5" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UpdatePage;
