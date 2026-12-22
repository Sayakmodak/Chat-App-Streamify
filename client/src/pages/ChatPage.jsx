// import React, { useEffect, useState, useMemo } from "react";
// import { useQuery } from "@tanstack/react-query";
// import api from "./../lib/api";
// import { useParams } from "react-router-dom";
// import useAuth from "../hooks/useAuth";
// import { StreamChat, Thread as StreamThread } from "stream-chat";
// import {
//   Channel,
//   ChannelHeader,
//   Chat,
//   MessageComposer,
//   MessageList,
//   // MessageInput,
//   // Thread,
//   // Window,
//   // ThreadHeader,
//   useCreateChatClient,
//   Thread,
//   ThreadHeader,
//   useThreadContext,
//   WorkspaceNavigationProvider,
//   defaultWorkspaceNavigation,
// } from "stream-chat-react";

// import {
//   ChatView,
//   ChannelSlot,
//   ThreadSlot,
//   ChatViewEmptyPlaceholder,
//   useChatViewNavigation,
//   useActiveThread,
// } from "stream-chat-react/slot-layout";

// import ChatLoader from "../components/ChatLoader";
// import toast from "react-hot-toast";

// // const apiKey = import.meta.env.VITE_STREAM_API_KEY;
// const apiKey = import.meta.env.VITE_STREAM_API_KEY?.trim();
// console.log(apiKey);

// console.log("Stream API key verification:", {
//   exists: Boolean(apiKey),
//   matchesDashboard: apiKey === "strm_pk_rtt6cd76qj6e",
//   length: apiKey?.length,
// });


// const layouts = [
//   {
//     id: "channels",
//     slots: ["channel", "thread"],
//   },
// ];

// const viewActionSlotResolvers = {
//   channels: {
//     openThread: () => "thread",
//   },
// };

// const ChannelPanel = () => {
//   return (
//     <ChannelSlot slot="channel" fallback={<ChatViewEmptyPlaceholder />}>
//       <ChannelHeader />
//       <MessageList />
//       <MessageComposer focus />
//     </ChannelSlot>
//   );
// };

// const TrackActiveThread = () => {
//   const thread = useThreadContext();

//   useActiveThread({
//     activeThread: thread,
//   });

//   return null;
// };

// const ThreadPanel = () => {
//   return (
//     <ThreadSlot slot="thread">
//       <TrackActiveThread />
//       <ThreadHeader />
//       <MessageList />
//       <MessageComposer focus />
//     </ThreadSlot>
//   );
// };


// const ChatPage = () => {
//   const { chatId } = useParams();
//   console.log(chatId);
  
//   const [chatClient, setChatClient] = useState(null);
//   const [channel, setChannel] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [activeThread, setActiveThread] = useState(null);

//   const { data: authData, isLoading: authLoading } = useAuth();
//   console.log(authData);

//   const { data: tokenData, isLoading } = useQuery({
//     queryKey: ["getStreamToken"],
//     queryFn: async () => {
//       const response = await api.get("/chat/token");
//       return response.data;
//     },
//     retry: false,
//     enabled: !!(authData.user), // after getting authData fully getStreamToken will run
//   });

//   console.log("Replies enabled:", channel?.config?.replies?.enabled);

//   useEffect(() => {
//     const initChat = async () => {
//       if (!tokenData?.token || !authData?.user) return;

//       try {
//         console.log("Initializing stream chat client...", apiKey);
//         const client = StreamChat.getInstance(apiKey);

//         await client.connectUser(
//           {
//             id: authData.user._id,
//             name: authData.user.fullName,
//             image: authData.user.profilePic,
//           },
//           tokenData.token,
//         );

//         const currentUserId = authData.user._id;
//         const channelId = [currentUserId, chatId].sort().join("-");

//         const currChannel = client.channel("messaging", channelId, {
//           members: [currentUserId, chatId],
//         });

//         await currChannel.watch();

//         setChatClient(client);
//         setChannel(currChannel);
//       } catch (error) {
//         console.error("Error initializing chat:", error);
//         toast.error("Could not connect to chat. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     initChat();
//   }, [tokenData?.token, authData?.user, chatId]);

//   const navigation = useMemo(
//     () => ({
//       ...defaultWorkspaceNavigation,

//       // Close the currently opened thread
//       closeThread: () => setActiveThread(null),

//       // Check whether a particular thread is active
//       isThreadActive: (threadId) => threadId === activeThread?.id,

//       // Allow the thread panel to be closed
//       isThreadDismissable: () => true,

//       // Open a thread when the user clicks Reply
//       openThread: (target) => {
//         if (!chatClient) return;

//         const thread =
//           target instanceof StreamThread
//             ? target
//             : chatClient.threads.ensure({
//                 channel: target.channel,
//                 parentMessage: target.message,
//               });

//         setActiveThread(thread);
//       },

//       // Keep track of currently opened threads
//       openThreads: activeThread ? [activeThread] : [],
//     }),
//     [chatClient, activeThread],
//   );

//   if (!chatClient || !channel || loading) return <ChatLoader />;
//   return (
//     // <div className="h-[93vh]">
//     //   <Chat client={chatClient}>
//     //     <Channel channel={channel}>
//     //       <div className="w-full relative">
//     //         {/* <CallButton handleVideoCall={handleVideoCall} /> */}
//     //         <Window>
//     //           <ChannelHeader />
//     //           <MessageList />
//     //           <MessageComposer focus />
//     //         </Window>
//     //       </div>
//     //       <Thread />
//     //     </Channel>
//     //   </Chat>
//     // </div>
//     // <div className="h-[93vh]">
//     //   <Chat client={chatClient}>
//     //     <Channel channel={channel}>
//     //       <div className="w-full relative flex flex-col h-full">
//     //         {/* <CallButton handleVideoCall={handleVideoCall} /> */}
//     //         <ChannelHeader />
//     //         <MessageList />
//     //         <MessageComposer focus />
//     //       </div>
//     //       {/* <Thread /> */}
//     //     </Channel>
//     //   </Chat>
//     // </div>
//     <div className="h-[93vh] w-full">
//       <Chat client={chatClient}>
//         <WorkspaceNavigationProvider value={navigation}>
//           <Channel channel={channel}>
//             <ChannelHeader />
//             <MessageList />
//             <MessageComposer focus />
//           </Channel>
//           {activeThread && (
//             <div className="str-chat messaging light streamify-thread-scope">
//             <Thread thread={activeThread}>
//               <ThreadHeader />
//               <MessageList />
//               <MessageComposer focus />
//             </Thread>
//             </div>
//           )}
//         </WorkspaceNavigationProvider>
//       </Chat>
//     </div>
//   );
// };

// export default ChatPage;


// // return (
// //   <div className="h-[93vh] w-full">
// //     <Chat client={chatClient}>
// //       <Channel channel={channel}>
// //         <ChannelHeader />
// //         <MessageList />
// //         <MessageComposer focus />
// //       </Channel>
// //     </Chat>
// //   </div>
// // );






import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { StreamChat } from "stream-chat";

import api from "./../lib/api";
import useAuth from "../hooks/useAuth";
import ChatLoader from "../components/ChatLoader";

import toast from "react-hot-toast";

import {
  Chat,
  ChannelHeader,
  MessageList,
  MessageComposer,
  ThreadHeader,
  useThreadContext,
} from "stream-chat-react";

import {
  ChatView,
  ChannelSlot,
  ThreadSlot,
  ChatViewEmptyPlaceholder,
  useChatViewNavigation,
  useActiveThread,
} from "stream-chat-react/slot-layout";

// Stream API key
const apiKey = import.meta.env.VITE_STREAM_API_KEY;

// Keep layouts outside the component.
// This prevents ChatView from resetting its layout on every render.
const layouts = [
  {
    id: "channels",
    slots: ["channel", "thread"],
  },
];

// -----------------------------------------
// 1. Main Channel Panel
// -----------------------------------------

const ChannelPanel = () => {
  return (
    <ChannelSlot slot="channel" fallback={<ChatViewEmptyPlaceholder />}>
      <ChannelHeader />
      <MessageList />
      <MessageComposer focus />
    </ChannelSlot>
  );
};

// -----------------------------------------
// 2. Track the active thread
// -----------------------------------------

const TrackActiveThread = () => {
  const thread = useThreadContext();

  useActiveThread({
    activeThread: thread,
  });

  return null;
};

// -----------------------------------------
// 3. Thread Panel
// -----------------------------------------

const ThreadPanel = () => {
  return (
    <ThreadSlot slot="thread">
      <TrackActiveThread />
      <ThreadHeader />
      <MessageList />
      <MessageComposer focus />
    </ThreadSlot>
  );
};

// -----------------------------------------
// 4. Channels View
// -----------------------------------------

const ChannelsView = () => {
  return (
    <>
      <ChannelPanel />
      <ThreadPanel />
    </>
  );
};

// -----------------------------------------
// 5. Open the current channel in ChatView
// -----------------------------------------

const OpenCurrentChannel = ({ channel }) => {
  const { open } = useChatViewNavigation();

  const openedChannelCid = useRef(null);

  useEffect(() => {
    if (!channel?.cid) return;

    // Prevent opening the same channel repeatedly.
    if (openedChannelCid.current === channel.cid) return;

    const result = open(
      {
        key: channel.cid,
        kind: "channel",
        source: channel,
      },
      {
        slot: "channel",
      },
    );

    if (result.status === "rejected") {
      console.error("Could not open channel:", result);
      return;
    }

    openedChannelCid.current = channel.cid;
  }, [channel, open]);

  return null;
};

// =========================================
// 6. Main ChatPage Component
// =========================================

const ChatPage = () => {
  const { chatId } = useParams();

  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [initError, setInitError] = useState("");

  // Get authenticated user
  const {
    data: authData,
    isLoading: authLoading,
    isError: authError,
  } = useAuth();

  // ---------------------------------------
  // Fetch Stream token from backend
  // ---------------------------------------

  const {
    data: tokenData,
    isLoading: tokenLoading,
    isError: tokenError,
  } = useQuery({
    queryKey: ["getStreamToken", authData?.user?._id],

    queryFn: async () => {
      const response = await api.get("/chat/token");
      return response.data;
    },

    enabled: !!authData?.user?._id,
    retry: false,
  });

  // ---------------------------------------
  // Initialize Stream Chat
  // ---------------------------------------

  useEffect(() => {
    if (!tokenData?.token || !authData?.user || !chatId || !apiKey) {
      return;
    }

    let cancelled = false;

    const initChat = async () => {
      try {
        setLoading(true);
        setInitError("");

        setChannel(null);
        setChatClient(null);

        console.log("Initializing Stream Chat...");

        const client = StreamChat.getInstance(apiKey);

        const currentUserId = authData.user._id;

        // Connect the current user only when necessary.
        if (client.userID !== currentUserId) {
          // Disconnect a previously connected account.
          if (client.userID) {
            await client.disconnectUser();
          }

          await client.connectUser(
            {
              id: currentUserId,
              name: authData.user.fullName,
              image: authData.user.profilePic,
            },
            tokenData.token,
          );
        }

        // Create a unique channel ID for both users.
        const channelId = [currentUserId, chatId].sort().join("-");

        const currChannel = client.channel("messaging", channelId, {
          members: [currentUserId, chatId],
        });

        // Watch the channel before rendering it.
        await currChannel.watch();

        if (cancelled) return;

        setChatClient(client);
        setChannel(currChannel);

        console.log("Stream Chat connected successfully!");
      } catch (error) {
        console.error("Error initializing Stream Chat:", error);

        if (!cancelled) {
          setInitError(error.message);
          toast.error("Could not connect to chat.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    initChat();

    return () => {
      cancelled = true;
    };
  }, [
    tokenData?.token,
    authData?.user?._id,
    authData?.user?.fullName,
    authData?.user?.profilePic,
    chatId,
  ]);

  // ---------------------------------------
  // Loading and error states
  // ---------------------------------------

  if (authLoading || (authData?.user && tokenLoading)) {
    return <ChatLoader />;
  }

  if (authError || tokenError || initError) {
    return (
      <div className="flex h-[93vh] items-center justify-center">
        <p className="text-error">
          {initError || "Unable to initialize Stream Chat. Please try again."}
        </p>
      </div>
    );
  }

  if (!authData?.user) {
    return (
      <div className="flex h-[93vh] items-center justify-center">
        Unable to load authenticated user.
      </div>
    );
  }

  if (!tokenData?.token) {
    return (
      <div className="flex h-[93vh] items-center justify-center">
        Stream token is unavailable.
      </div>
    );
  }

  if (loading || !chatClient || !channel) {
    return <ChatLoader />;
  }

  // ---------------------------------------
  // Final Chat UI
  // ---------------------------------------

  return (
    <div className="h-[93vh] w-full min-h-0 overflow-hidden">
      <Chat client={chatClient} theme="messaging light">
        <ChatView
          layouts={layouts}
          views={{
            channels: <ChannelsView />,
          }}
        >
          <OpenCurrentChannel channel={channel} />
        </ChatView>
      </Chat>
    </div>
  );
};

export default ChatPage;

