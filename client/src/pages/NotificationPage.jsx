import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React from 'react';
import api from '../lib/api';
import { toast } from 'react-hot-toast';
import { BellIcon, ClockIcon, MessageSquareIcon, UserCheckIcon } from 'lucide-react';
import NoNotifications from '../components/NoNotifications';

const NotificationPage = () => {
  const queryClient = useQueryClient();
  const {
    data: frndReqs,
    isLoading: frndReqLoading,
    isError,
    isSuccess,
  } = useQuery({
    queryKey: ["getFriendReqs"],
    queryFn: async () => {
      const response = await api.get("/user/get-friend-request");
      return response.data;
    },
  });

  if(!frndReqLoading){
    console.log(frndReqs);
  }

  const showAllFriendReq = frndReqs?.showAllFriendReq || [];
  const acceptedFriendReqMsg = frndReqs?.acceptedFriendReqMsg || [];

  // accept friend request
  const { mutate, data, isPending } = useMutation({
    mutationFn: async (recipientId) => {
      const response = await api.put(
        `/user/accept-friend-request/${recipientId}/accept`,
      );
      return response.data;
    },
    onSuccess: (res)=>{
      queryClient.invalidateQueries({ queryKey: ["getrecommendedfriends"]});
      queryClient.invalidateQueries({ queryKey: ["getFriendReqs"] });
      toast.success("Accepted")
      console.log(res.message);
    },

    onError: (err)=>{
      console.log(err.response.data.message);
    }
  });

  const handleOnClick = (recipientId) => {
    mutate(recipientId);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-4xl space-y-8">
        <div className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
          Notifications
        </div>

        {/* {!frndReqs ? (
          <>No notifications</>
        ) : ( */}
        {/* <> */}
        {frndReqLoading ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : (
          <>
            {showAllFriendReq.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <UserCheckIcon className="h-5 w-5 text-primary" />
                  Friend Requests
                  <span className="badge badge-primary ml-2">
                    {showAllFriendReq.length}
                  </span>
                </h2>

                <div className="space-y-3">
                  {showAllFriendReq.map((elm) => {
                    return (
                      <div
                        className="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
                        key={elm._id}
                      >
                        <div className="card-body p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="avatar w-14 h-14 rounded-full bg-base-300">
                                <img
                                  src={elm.sender.profilePic}
                                  alt={elm.sender.fullName}
                                />
                              </div>
                              <div>
                                <h3 className="font-semibold">
                                  {elm.sender.fullName}
                                </h3>
                                <div className="flex flex-wrap gap-1.5 mt-1">
                                  <span className="badge badge-secondary badge-sm">
                                    Native: {elm.sender.nativeLanguage}
                                  </span>
                                  <span className="badge badge-outline badge-sm">
                                    Learning: {elm.sender.learningLanguage}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <button
                              className="btn btn-primary btn-sm"
                              onClick={() => handleOnClick(elm.recipient)}
                              disabled={isPending}
                            >
                              Accept
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {acceptedFriendReqMsg.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <BellIcon className="h-5 w-5 text-success" />
                  New Connections
                </h2>

                <div className="space-y-3">
                  {acceptedFriendReqMsg.map((elm) => (
                    <div key={elm._id} className="card bg-base-200 shadow-sm">
                      <div className="card-body p-4">
                        <div className="flex items-start gap-3">
                          <div className="avatar mt-1 size-10 rounded-full">
                            <img
                              src={elm.recipient.profilePic}
                              alt={elm.recipient.fullName}
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold">
                              {elm.recipient.fullName}
                            </h3>
                            <p className="text-sm my-1">
                              {elm.recipient.fullName} accepted your friend
                              request
                            </p>
                            <p className="text-xs flex items-center opacity-70">
                              <ClockIcon className="h-3 w-3 mr-1" />
                              Recently
                            </p>
                          </div>
                          <div className="badge badge-success">
                            <MessageSquareIcon className="h-3 w-3 mr-1" />
                            New Friend
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {showAllFriendReq.length === 0 && acceptedFriendReqMsg.length === 0 && (
              <NoNotifications />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default NotificationPage

// after accepting the friend req, refetch or refresh the incoming friendReq query and getMyFriends.