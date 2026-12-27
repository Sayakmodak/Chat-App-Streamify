import { useCallback, useEffect, useState } from "react";
import useAuth from "../hooks/useAuth.js";

import {
  CallingState,
  StreamCall,
  StreamVideo,
  StreamVideoClient,
  useCall,
  useCallStateHooks,
  StreamTheme,
  ParticipantView,
  SpeakerLayout,
  CallControls,
} from "@stream-io/video-react-sdk";

import "@stream-io/video-react-sdk/dist/css/styles.css";

const apiKey = import.meta.env.VITE_STREAM_API_KEY;
import { Navigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "../lib/api.js";
import ChatLoader from "../components/ChatLoader.jsx";

const CallPage = () => {
  const [call, setCall] = useState();
  const [client, setClient] = useState();

  const { callId } = useParams();
  const { data: authUser, isLoading: authLoading, isSuccess } = useAuth();
  const userData = authUser?.user;
  const userId = authUser?.user._id;
  // console.log(userData);

  const {
    data: tokenData,
    isLoading: tokenLoading,
    isSuccess: tokenSuccess,
    isError: tokenError,
  } = useQuery({
    queryFn: async () => {
      const response = await api.get("/chat/token");
      return response.data;
    },
    retry: false,
    enabled: !!userData,
  });
  const token = tokenData?.token;
  // console.log(token);

  useEffect(() => {
    if (!userId || !callId || !token) {
      return;
    }
    const initCall = async () => {
      try {
        const user = {
          id: userId,
          name: authUser?.user?.fullName,
          image: authUser?.user?.profilePic,
        };

        const client = new StreamVideoClient({ apiKey, user, token });
        const call = client.call("default", callId);
        await call.join({ create: true });
        await call.camera.enable();
        await call.microphone.enable();

        setClient(client);
        setCall(call);
      } catch (error) {
        console.error("Error initializing Stream Video call:", error);
        toast.error(
          "Could not connect to with the vide call. Please try again.",
        );
      }
    };
    initCall();
  }, [callId, userId, token]);

  if (tokenLoading) {
    return <ChatLoader />;
  }
  if (authLoading) {
    return <ChatLoader />;
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <div className="relative">
        {client && call ? (
          <StreamVideo client={client}>
            <StreamCall call={call}>
              <CallNotificationSounds />
              <MyUILayout callId={callId} />
            </StreamCall>
          </StreamVideo>
        ) : (
          <div className="flex items-center justify-center h-full">
            {/* <p>Could not initialize call. Please refresh or try again later.</p> */}
            <ChatLoader />
          </div>
        )}
      </div>
    </div>
  );
};

export default CallPage;

const MyUILayout = ({callId}) => {
  const call = useCall();
  const {
    useCallCallingState,
    useLocalParticipant,
    useRemoteParticipants,
    useParticipantCount,
  } = useCallStateHooks();

  const callingState = useCallCallingState();
  const participantCount = useParticipantCount();
  const localParticipant = useLocalParticipant();
  const remoteParticipants = useRemoteParticipants();

  if (callingState === CallingState.LEFT) {
    return <div>You left the call. <Navigate to={`/`}/></div>;
  }

  if (callingState !== CallingState.JOINED) {
    return <div>Loading...</div>;
  }

  return (
    <StreamTheme>
      {/* <MyParticipantList participants={remoteParticipants} />
      <MyFloatingLocalParticipant participant={localParticipant} /> */}
      <SpeakerLayout participantsBarPosition={"bottom"} />
      <CallControls />
    </StreamTheme>
  );
};

export const MyParticipantList = ({ participants }) => {
  return (
    <div style={{ display: "flex", flexDirection: "row", gap: "8px" }}>
      {participants.map((participant) => (
        <ParticipantView
          participant={participant}
          key={participant.sessionId}
        />
      ))}
    </div>
  );
};

export const MyFloatingLocalParticipant = ({ participant }) => {
  if (!participant) {
    return <p>Error: No local participant</p>;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: "15px",
        left: "15px",
        width: "240px",
        height: "135px",
        boxShadow: "rgba(0, 0, 0, 0.1) 0px 0px 10px 3px",
        borderRadius: "12px",
      }}
    >
      <ParticipantView participant={participant} />
    </div>
  );
};


const CallNotificationSounds = ()=>{
  const audioCache = new Map();

const playSoundFromUrl = async (url) => {
  let doPlay = audioCache.get(url);

  if (!doPlay) {
    // Wait for an audio file to load
    const canPlayPromise = new Promise((resolve) => {
      const audio = new Audio(url);
      audio.addEventListener("canplaythrough", () => resolve(audio), {
        once: true,
      });
    });

    doPlay = async () => {
      const audio = await canPlayPromise;
      await audio.play();
    };

    // Save to cache
    audioCache.set(url, doPlay);
  }

  await doPlay();
};

const useNotificationSounds = () => {
  const call = useCall();
  // We don't want to play the sound when the user joins themself
  const isSelf = useCallback(
    (userId) => userId === call?.currentUserId,
    [call],
  );

  useEffect(() => {
    if (!call) return;
    const unlistenJoin = call.on("call.session_participant_joined", (event) => {
      if (!isSelf(event.participant.user.id)) {
        playSoundFromUrl("/sounds/joined.mp3");
      }
    });

    const unlistenLeft = call.on("call.session_participant_left", (event) => {
      if (!isSelf(event.participant.user.id)) {
        playSoundFromUrl("/sounds/left.mp3");
      }
    });

    return () => {
      unlistenJoin();
      unlistenLeft();
    };
  }, [call, isSelf]);
};

  useNotificationSounds();
}