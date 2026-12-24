import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import OnboardingPage from "./pages/OnboardingPage.jsx";
import CallPage from "./pages/CallPage";
import NotificationPage from "./pages/NotificationPage";
import ChatPage from "./pages/ChatPage.jsx";
import { Toaster } from "react-hot-toast";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";

import "./index.css";
import "stream-chat-react/dist/css/index.css";

import axios from "axios";
import ProtectedRoutes from "./utils/ProtectedRoutes.jsx";
// import "stream-chat-react/dist/css/v2/index.css";

// request for getUser
// const {data, isLoading, isError, isSuccess} = useQuery({
//   queryKey: ['authUser'],
//   queryFn: async ()=>{
//     const response = await axios.get("http://localhost:3000/api/auth/me");
//     return response.data;
//   }
// });

// const isUser = data?.user;

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <HomePage />,
//   },
//   {
//     path: "/login",
//     element: <LoginPage />,
//   },
//   {
//     path: "/signup",
//     element: <SignUpPage />,
//   },

//   {
//     element: <ProtectedRoutes isAuthenticated={isUser} />,
//     children: [
//       {
//         path: "/call",
//         element: <CallPage />,
//       },
//       {
//         path: "/notifications",
//         element: <NotificationPage />,
//       },
//       {
//         path: "/onboarding",
//         element: <OnboardingPage />,
//       },
//       {
//         path: "/chat",
//         element: <ChatPage />,
//       },
//     ],
//   },
// ]);

// Create a client
export const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <StrictMode>
      <Toaster />
      <App/>
    </StrictMode>
  </QueryClientProvider>
);
