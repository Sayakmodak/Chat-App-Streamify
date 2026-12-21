import {
  useMutation,
  useQuery,
  useQueryClient,
  useQueryErrorResetBoundary,
} from "@tanstack/react-query";
import api from "./../lib/api";
import { Link } from "react-router";
import { CheckCircleIcon, MapPinIcon, UserPlusIcon, UsersIcon } from "lucide-react";
import { useEffect, useState } from "react";
import NoFriendsFound from "./../components/NoFriendsFound";
import FriendCard, { getLanguageFlag } from "../components/FriendCard";

const HomePage = () => {
  const queryClient = useQueryClient();
  const [outgoingReqIds, setOutgoingReqIds] = useState(new Set());

  const { data: myFriendData, isLoading } = useQuery({
    queryKey: ["getFriends"],
    queryFn: async () => {
      const response = await api.get("/user/getmyfriends");
      return response.data;
    },
  });
  console.log(myFriendData);
  let friends = [];
  if (!isLoading) {
    friends = myFriendData.user?.friends;
  }
  // console.log(friends);

  const { data: recommendedFriends, isLoading: recommendedFriendsLoading } =
    useQuery({
      queryKey: ["getrecommendedfriends"],
      queryFn: async () => {
        const response = await api.get("/user/getrecommendedfriends");
        return response.data;
      },
    });
  let getRecommendedFriends = [];
  if (!recommendedFriendsLoading) {
    console.log(recommendedFriends.recommendedFriends);
    getRecommendedFriends = recommendedFriends.recommendedFriends;
  }

  const { data: outGoingReqData, isLoading: outGoingReqLoading } = useQuery({
    queryKey: ["outGoingReqs"],
    queryFn: async () => {
      const response = await api.get("/user/get-outgoing-friend-request");
      return response.data;
    },
  });

  let outGoingReqs = [];
  if (!outGoingReqLoading) {
    console.log("outGoingReqData ", outGoingReqData.getOutGoingReq);
    outGoingReqs = outGoingReqData.getOutGoingReq;
    // console.log(outGoingReqs.length);
  }

  const { mutate, data, isPending, isError } = useMutation({
    mutationFn: async (recipientId) => {
      const response = await api.post(
        `/user/send-friend-request/${recipientId}`,
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["outGoingReqs"] });
    },
  });

  const handleOnClick = (recipientId) => {
    mutate(recipientId);
  };

  useEffect(() => {
    const outGoingIds = new Set();
    if (outGoingReqs.length > 0) {
      outGoingReqs.forEach((elm) => {
        outGoingIds.add(elm.recipient._id); // 6b27f0c2e522e401d9ffe603
      });
    }
    setOutgoingReqIds(outGoingIds);
  }, [outGoingReqData]);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Your Friends
          </h2>
          <Link to="/notifications" className="btn btn-outline btn-sm">
            <UsersIcon className="mr-2 size-4" />
            Friend Requests
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg" />
          </div>
        ) : friends.length == 0 ? (
          <NoFriendsFound />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full"> */}
            {friends.map((elm) => {
              return <FriendCard key={elm._id} friend={elm} />;
            })}
          </div>
        )}

        <section>
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Meet New Learners
                </h2>
                <p className="opacity-70">
                  Discover perfect language exchange partners based on your
                  profile
                </p>
              </div>
            </div>
          </div>
          {recommendedFriendsLoading ? (
            <div className="flex justify-center py-12">
              <span className="loading loading-spinner loading-lg" />
            </div>
          ) : getRecommendedFriends.length == 0 ? (
            <div className="card bg-base-200 p-6 text-center">
              <h3 className="font-semibold text-lg mb-2">
                No recommendations available
              </h3>
              <p className="text-base-content opacity-70">
                Check back later for new language partners!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {getRecommendedFriends.map((elm) => {
                const hadAlreadySent = outgoingReqIds.has(elm._id);

                return (
                  <div
                    className="card bg-base-200 hover:shadow-lg transition-all duration-200"
                    key={elm._id}
                  >
                    <div className="card-body p-5 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="avatar size-16 rounded-full">
                          <img src={elm.profilePic} alt={elm.fullName} />
                        </div>

                        <div>
                          <h3 className="font-semibold text-lg">
                            {elm.fullName}
                          </h3>
                          {elm.location && (
                            <div className="flex items-center text-xs opacity-70 mt-1">
                              <MapPinIcon className="size-3 mr-1" />
                              {elm.location}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-nowrap items-center gap-2">
                        <span className="badge badge-secondary badge-sm whitespace-nowrap">
                          {getLanguageFlag(elm.nativeLanguage)}
                          Native: {capitalize(elm.nativeLanguage)}
                        </span>
                        <span className="badge-sm whitespace-nowrap badge badge-outline">
                          {getLanguageFlag(elm.learningLanguage)}
                          Learning: {capitalize(elm.learningLanguage)}
                        </span>
                      </div>

                      {elm.bio && (
                        <p className="text-sm opacity-70">{elm.bio}</p>
                      )}

                      <button
                        onClick={() => handleOnClick(elm._id)}
                        className={`btn w-full mt-2 ${hadAlreadySent ? "btn-disabled" : "btn-primary"}`}
                        disabled={isPending || hadAlreadySent}
                      >
                        {hadAlreadySent ? (
                          <>
                            <CheckCircleIcon className="size-4 mr-2" />
                            Request Sent
                          </>
                        ) : (
                          <>
                            <UserPlusIcon className="size-4 mr-2" />
                            Send Friend Request
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default HomePage;

export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
