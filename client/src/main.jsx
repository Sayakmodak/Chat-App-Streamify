import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import HomePage from './pages/HomePage';
import LoginPage from "./pages/LoginPage.jsx";
import SignUpPage from "./pages/LoginPage.jsx";
import OnboardingPage from "./pages/LoginPage.jsx";
import CallPage from './pages/CallPage';
import NotificationPage from './pages/NotificationPage';
import ChatPage from "./pages/ChatPage.jsx";
import { Toaster } from "react-hot-toast";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignUpPage />,
  },
  {
    path: "/call",
    element: <CallPage />,
  },
  {
    path: "/notifications",
    element: <NotificationPage />,
  },
  {
    path: "/onboarding",
    element: <OnboardingPage />,
  },
  {
    path: "/chat",
    element: <ChatPage />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    <Toaster />
    <RouterProvider router={router} />
    
  </StrictMode>
);
