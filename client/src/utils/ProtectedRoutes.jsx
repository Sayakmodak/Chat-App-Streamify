import { Navigate, Outlet } from 'react-router-dom'
import LoginPage from '../pages/LoginPage.jsx'

const ProtectedRoutes = ({isAuthenticated}) => {
    if(!isAuthenticated){
      return <Navigate to={<LoginPage/>} />
    }
  return (
    <Outlet />
  )
}

export default ProtectedRoutes
