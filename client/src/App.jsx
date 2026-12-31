import { useQuery } from "@tanstack/react-query";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoutes from "./utils/ProtectedRoutes";
import CallPage from "./pages/CallPage";
import NotificationPage from "./pages/NotificationPage";
import OnboardingPage from "./pages/OnboardingPage";
import ChatPage from "./pages/ChatPage";
import PageLoader from "./components/PageLoader";
import api from "./lib/api";
import Layout from "./components/Layout";
import { useStore } from "../src/lib/themeStore.js";
import ChatPage2 from "./pages/ChatPage2.jsx";
import UpdatePage from "./pages/UpdatePage.jsx";

function App() {
  const { theme, changeTheme } = useStore();
  // check whether the user is authenticated or not
  const { data, isLoading, isSuccess, isError } = useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      const response = await api.get("/auth/me");
      return response.data;
    },
    retry: false,
  });

  if (isLoading) return <PageLoader />;
  const isUser = data?.user;
  // console.log(isUser);
  const isOnBoarded = data?.user?.isOnboarded;

  const router = createBrowserRouter([
    {
      path: "/",
      element: isUser ? (
        <Layout showSidebar={true}>
          <HomePage />
        </Layout>
      ) : (
        <Navigate to={"/signup"} />
      ),
    },
    {
      path: "/signup",
      element: <SignUpPage />,
    },
    {
      path: "/login",
      element: !isUser ? <LoginPage /> : <Navigate to="/" />,
    },

    {
      element: <ProtectedRoutes isAuthenticated={isUser} />,
      children: [
        {
          path: "/call/:callId",
          element: isOnBoarded ? <CallPage /> : <Navigate to={"/login"} />,
        },
        {
          path: "/notifications",
          element:
            isUser && isOnBoarded ? (
              <Layout showSidebar={true}>
                <NotificationPage />
              </Layout>
            ) : (
              <Navigate to={"/login"} />
            ),
        },
        {
          path: "/onboarding",
          element:
            isUser && isOnBoarded === false ? (
              <OnboardingPage />
            ) : (
              <Navigate to={"/"} />
            ),
        },
        {
          path: "/chat/:chatId",
          element:
            isUser && isOnBoarded ? (
              <Layout showSidebar={false}>
                {" "}
                <ChatPage />
              </Layout>
            ) : (
              <Navigate to={"/login"} />
            ),
        },
        {
          path: "/profile",
          element:
            isUser && isOnBoarded ? (
              <Layout showSidebar={true}>
                <UpdatePage />
              </Layout>
            ) : (
              <Navigate to={"/login"} />
            ),
        },
      ],
    },
  ]);
  return (
    <div className="min-h-screen" data-theme={theme}>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
