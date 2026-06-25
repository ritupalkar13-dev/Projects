import {useState} from 'react';
import { Outlet,useNavigate } from 'react-router-dom';
import { logo } from '../assets';
import DynamicNav from '../components/Menu/DynamicNav';
import { FaAngleRight,FaAngleLeft,FaSignOutAlt  } from "react-icons/fa";
import { useGlobalContext } from '../context/GlobalProvider.jsx'; 

const ProtectedRoute = () => {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    navigate("/");
  };
  const { user } = useGlobalContext();
  return (
    <div className="flex min-h-screen">
      {/* Left Side Menu */}
      <aside
        className={`flex flex-col border-r border-gray-200 p-0 transition-all duration-300 ease-in-out
        ${isOpen ? "w-64" : "w-16"}`}
      >
        <div className="flex px-4 py-2 items-center justify-between">
          {/*<img
            src={logo}
            alt="Logo"
            className="h-10 md:h-auto md:w-full"
          />*/}
          {/* Title */}
          {isOpen && (
            <div>
              <h2 className="text-xl font-semibold text-blue-500">Asset Pro</h2>
              <p className="text-xs text-gray-500">Management System</p>
            </div>
          )}

          {/* Toggle Icon */}
          <button className="text-gray-500" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaAngleLeft size={20} /> : <FaAngleRight size={20} />}
          </button>

        </div>
        {/* User Section */}
        <div className={`flex items-center gap-3 px-4 py-3 border-t border-b border-gray-200 ${isOpen ? "justify-start" : "justify-center"}`}>
          <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
            {user?.name?.charAt(0)||'G'}
          </div>
          {isOpen && (
            <div>
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
          )}
        </div>

        <DynamicNav isOpen={isOpen} />

        <button onClick={handleLogout}
          className={`mt-auto flex border-t border-gray-200 items-center gap-2 w-full px-4 py-4 text-md text-red-600 hover:bg-gray-100
            ${isOpen ? "justify-start" : "justify-center"}`}>
        <FaSignOutAlt />{isOpen && "Logout"}
        </button>
     
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-0 bg-gray-100">
        <div className="pl-2">
            <h2 className="text-xl font-semibold text-blue-500 p-2">Welcome back, {user?.name}!</h2>
            <p className="text-xs text-gray-500 pl-2">Here's what's happening with your assets today.</p>
        </div>    
        <Outlet />
      </main>
    </div>
  );
};

export default ProtectedRoute;
