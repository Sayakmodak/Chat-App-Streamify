import { MailIcon, SaveIcon, UserIcon } from 'lucide-react';
import React from 'react'

const UpdatePage = () => {
  return (
    <div className="min-h-[85vh] bg-base-200 px-4 py-10">
      <div className="mx-auto max-w-xl">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Update Profile
          </h1>

          <p className="mt-2 text-base-content/60">
            Manage your personal information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="card border border-base-300 bg-base-100 shadow-xl">
          <div className="card-body p-6 sm:p-8">

            {/* Profile Icon */}
            <div className="mb-6 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <UserIcon className="h-10 w-10 text-primary" />
              </div>
            </div>

            <h2 className="mb-6 text-center text-xl font-semibold">
              Personal Information
            </h2>

            <form className="space-y-5">

              {/* Full Name */}
              <div>
                <label className="label">
                  <span className="label-text font-medium">
                    Full Name
                  </span>
                </label>

                <label className="input input-bordered flex w-full items-center gap-3">
                  <UserIcon className="h-5 w-5 opacity-60" />

                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    className="grow"
                    required
                  />
                </label>
              </div>

              {/* Email */}
              <div>
                <label className="label">
                  <span className="label-text font-medium">
                    Email Address
                  </span>
                </label>

                <label className="input input-bordered flex w-full items-center gap-3">
                  <MailIcon className="h-5 w-5 opacity-60" />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="grow"
                    required
                  />
                </label>
              </div>

              {/* Save Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="btn btn-primary w-full"
                >
                  {/* {isPending ? (
                    <>
                      <span className="loading loading-spinner loading-sm" />
                      Updating...
                    </>
                  ) : ( */}
                    <>
                      <SaveIcon className="h-5 w-5" />
                      Save Changes
                    </>
                  {/* )} */}
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

export default UpdatePage
