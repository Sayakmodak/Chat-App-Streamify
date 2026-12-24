import React, { useId } from "react";
import {
  Chat,
  useCreateChatClient,
  Channel,
  ChannelHeader,
  MessageComposer,
  ChannelNavigation,
  MessageList,
  Thread,
  ThreadHeader,
} from "stream-chat-react";

import { ChatView, Slot, ThreadSlot } from "stream-chat-react/slot-layout";

import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { StreamChat, ChannelPaginator } from "stream-chat";

import api from "./../lib/api";
import useAuth from "../hooks/useAuth";
import ChatLoader from "../components/ChatLoader";
import "stream-chat-react/dist/css/index.css";
import "../index.css";

const apiKey = import.meta.env.VITE_STREAM_API_KEY;

const sort = [{ direction: -1, field: 'last_message_at' }];


// const chatViewLayouts = [{ id: "channels", slots: ["thread"] }];

const chatViewLayouts = [{ id: 'channels', slots: ['left', 'right'] }];

const slotRenderers = {
  channel: ({ source }) => (
    <Channel channel={source}>
      <ChannelHeader />
      <MessageList />
      <MessageComposer />
    </Channel>
  ),
  thread: ({ source }) => (
    <Thread thread={source}>
      <ThreadHeader />
      <MessageList />
      <MessageComposer />
    </Thread>
  ),
};

const deriveWorkspaceNavigation = (base) => ({
  openChannel: (channel, options) =>
    base.openChannel(channel, {
      ...options,
      additive:
        options?.additive ?? !!(options?.event?.metaKey || options?.event?.ctrlKey),
    }),
});

// const ChannelWorkspace = ({ channel }) => {
//   return (
//     <>
//       <Channel channel={channel}>
//         <ChannelHeader />
//         <MessageList />
//         <MessageComposer />
//       </Channel>
//       <ThreadSlot slot="thread">
//         <ThreadHeader />
//         <MessageList />
//         <MessageComposer />
//       </ThreadSlot>
//     </>
//   );
// };

const ChannelsWorkspace = ({ channel }) => (
  <>
    <ChannelNavigation />
    {/* The slots' own container, so `layout.css` can react to the width they share. */}
    <div className="channel-slots">
      <Slot slot="left" />
      <Slot slot="right" />
    </div>
    {/* <Channel channel={channel}>
      <ChannelHeader />
      <MessageList />
      <MessageComposer />
    </Channel> */}
    {/* <ThreadSlot slot="thread">
      <ThreadHeader />
      <MessageList />
      <MessageComposer />
    </ThreadSlot> */}
  </>
);

const ChatPage2 = () => {
  const { chatId } = useParams();

  // Get authenticated user
  const {
    data: authData,
    isLoading: authLoading,
    isError: authError,
    isSuccess,
  } = useAuth();

  //   let user = "";
  //   if (!authLoading) {
  //     user = authData?.user;
  //   }
  // console.log(user);
  const user = authData?.user;
  const userId = user?._id;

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

    enabled: !!authData?.user?._id, // will run this after getting the authData fully
    retry: false,
  });
  const token = tokenData?.token;
  // console.log(token);

  const filters = {
    type: "messaging",
    members: { $in: [userId] },
  };

  // useEffect(() => {
  //   if (!tokenData.token || !chatId || !authData?.user?._id || !apiKey) {
  //     return;
  //   }
  //   const initChat = async ()=>{
  //       try {
  //       const client = useCreateChatClient({
  //         apiKey,
  //         tokenOrProvider: tokenData.token,
  //         userData: {
  //           id: authData?.user?._id,
  //           name: authData?.user?.fullName,
  //           image: authData?.user?.profilePic,
  //         },
  //       });

  //       const channelId = [userId, chatId].sort().join("-");
  //       const channel = client.channel("messaging", channelId, {
  //         members: [userId, chatId],
  //       });

  //       await channel.watch();
  //       setChannel(channel);
  //       setChatClient(client);
  //       console.log("Stream Chat connected successfully!");

  //       } catch (error) {
  //       console.error("Error initializing Stream Chat:", error);
  //         toast.error("Could not connect to chat. Please try again.");
  //       } finally{
  //           setLoading(false);
  //       }
  //   }

  //   initChat();

  // }, [tokenData?.token, chatId, userId]);

  // return (
  //   <div className="h-[93vh] w-full min-h-0 overflow-hidden">
  //     <Chat client={chatClient}>  { /* we have to make sure that client must not be null or not being rendered before the initChannel() called */}

  //     {/* <Chat client={chatClient}> */}
  //       <ChatView
  //         layouts={chatViewLayouts}
  //         views={{ channels: <ChannelWorkspace channel={channel} /> }}
  //       />
  //     </Chat>
  //   </div>
  // );

  if (authLoading) {
    return <ChatLoader />;
  }

  if (authError || !userId) {
    return <p>Unable to authenticate user.</p>;
  }

  if (tokenLoading) {
    return <ChatLoader />;
  }

  if (tokenError || !token) {
    return <p>Unable to fetch Stream token.</p>;
  }

  if (!chatId) {
    return <p>Missing chat id</p>;
  }

  return <ConnectChatPage user={user} token={token} chatId={chatId} filters={filters}/>;
};

export default ChatPage2;

const decodeToken = (token) => {
  const payload = token.split(".")[1];
  const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")));
};

const ConnectChatPage = ({ user, token, chatId, filters }) => {
  // const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);

  const userId = String(user._id);
  // console.log(token);

  const decodedToken = decodeToken(token);
  console.log("FE userid ", userId);
  console.log("Token User ID:", decodedToken.user_id);
  console.log("IDs matching:", userId === decodedToken.user_id);

  console.log("Values passed to Stream:", {
    userDataId: userId,
    tokenUserId: decodeToken(token).user_id,
    idsMatch: userId === decodeToken(token).user_id,
    tokenAvailable: Boolean(token),
    tokenType: typeof token,
  });

  const client = useCreateChatClient({
    apiKey,
    tokenOrProvider: token,
    userData: {
      id: userId,
      name: user?.fullName,
      image: user?.profilePic,
    },
  });

  useEffect(() => {
    if (!client || !apiKey || !user || !token || !chatId || !userId) {
      return;
    }

    // let isCancelled = false;

    const initChat = async () => {
      try {
        setChannel(null);
        setLoading(true);

        const channelId = [userId, chatId].sort().join("-");
        const channel = client.channel("messaging", channelId, {
          members: [userId, chatId],
        });

        await channel.watch();
        // if (!isCancelled) {
          setChannel(channel);
          console.log("Stream Chat connected successfully!");
        // }
        // setChatClient(client);
        const paginator = new ChannelPaginator({
          client,
          filters,
          id: "channels:default",
          paginatorOptions: { pageSize: 10 },
          sort,
        });
        client.channelManager.insertPaginator({ paginator });
        return () => {
          client.channelManager.removePaginator(paginator);
        };
      } catch (error) {
        console.error("Error initializing Stream Chat:", error);
        toast.error("Could not connect to chat. Please try again.");
      } finally {
        // if (!isCancelled) {
          setLoading(false);
        // }
      }
    };

    initChat();
    // return () => {
    //   isCancelled = true;
    // };
  }, [client, token, chatId]);

  if (!client || loading) {
    return <ChatLoader />;
  }

  return (
    <div className="h-[90vh] w-full min-h-0 overflow-hidden border-red-600">
      <Chat client={client}>
        {" "}
        {/* we have to make sure that client must not be null or not being rendered before the initChannel() called */}
        {/* <Chat client={chatClient}> */}
        <ChatView
          deriveWorkspaceNavigation={deriveWorkspaceNavigation}
          layouts={chatViewLayouts}
          slotRenderers={slotRenderers}
          // views={{ channels: <ChannelWorkspace channel={channel} /> }}
          views={{ channels: <ChannelsWorkspace channel={channel} /> }}
        />
      </Chat>
    </div>
  );
};
