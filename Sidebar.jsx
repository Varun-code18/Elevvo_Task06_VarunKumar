import { NavLink } from 'react-router-dom';
import { FiHome, FiFolder, FiUser, FiDollarSign } from 'react-icons/fi';

const Sidebar = ({ sidebarOpen }) => {
  return (
    <aside className={`bg-blue-600 text-white ${sidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300`}>
      <div className="p-4 flex flex-col h-full">
        <h1 className={`text-2xl font-bold mb-8 ${!sidebarOpen && 'hidden'}`}>TechnoLogia</h1>
        
        <nav className="flex-1">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `flex items-center p-3 rounded-lg mb-2 ${isActive ? 'bg-blue-700' : 'hover:bg-blue-500'}`
            }
          >
            <FiHome size={20} />
            {sidebarOpen && <span className="ml-3">Overview</span>}
          </NavLink>
          
          <NavLink 
            to="/projects" 
            className={({ isActive }) => 
              `flex items-center p-3 rounded-lg mb-2 ${isActive ? 'bg-blue-700' : 'hover:bg-blue-500'}`
            }
          >
            <FiFolder size={20} />
            {sidebarOpen && <span className="ml-3">Projects</span>}
          </NavLink>
          
          <NavLink 
            to="/profile" 
            className={({ isActive }) => 
              `flex items-center p-3 rounded-lg mb-2 ${isActive ? 'bg-blue-700' : 'hover:bg-blue-500'}`
            }
          >
            <FiUser size={20} />
            {sidebarOpen && <span className="ml-3">Profile</span>}
          </NavLink>
        </nav>
        
        <div className={`p-3 bg-blue-700 rounded-lg ${!sidebarOpen && 'hidden'}`}>
          <div className="flex items-center">
            <FiDollarSign size={20} />
            <div className="ml-3">
              <p className="text-sm">Total Earnings</p>
              <p className="font-bold">PKR 124,500</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;