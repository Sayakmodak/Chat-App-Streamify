import {useQuery } from '@tanstack/react-query';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import ProtectedRoutes from './utils/ProtectedRoutes';
import axios from 'axios';
import CallPage from './pages/CallPage';
import NotificationPage from './pages/NotificationPage';
import OnboardingPage from './pages/OnboardingPage';
import ChatPage from './pages/ChatPage';

function App() {
  const {data, isLoading, isSuccess, isError} = useQuery({
    queryKey: ['authUser'],
    queryFn: async () =>{
      const response = await axios.get("http://localhost:3000/api/auth/me");
      return response.data;
    }
  })

  const isUser = data?.user;

  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomePage/>
    },
    {
      path: "/signup",
      element: <SignUpPage/>
    },
    {
      path: "/login",
      element: <LoginPage/>
    },

    {
      element: <ProtectedRoutes isAuthenticated={isUser}/>,
      children: [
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
      ]
    }

  ])
  return <RouterProvider router={router}/>;
}

export default App
