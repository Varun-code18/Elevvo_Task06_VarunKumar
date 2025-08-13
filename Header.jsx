import { useState } from 'react';
import { FiBell, FiMenu } from 'react-icons/fi';

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  
  const notifications = [
    { id: 1, text: 'Project "E-commerce" completed', time: '2 hours ago' },
    { id: 2, text: 'Payment received for "Blog Design"', time: '1 day ago' },
    { id: 3, text: 'New project "Portfolio Website" assigned', time: '3 days ago' }
  ];

  return (
    <header className="bg-white shadow-sm z-10">
      <div className="flex items-center justify-between px-4 py-3">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-gray-500 hover:text-gray-600"
        >
          <FiMenu size={24} />
        </button>
        
        <div className="relative">
          <button 
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="text-gray-500 hover:text-gray-600 relative"
          >
            <FiBell size={24} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-md shadow-lg py-1 z-20">
              <h3 className="px-4 py-2 font-medium text-gray-700 border-b">Notifications</h3>
              {notifications.map(notification => (
                <div key={notification.id} className="px-4 py-2 hover:bg-gray-50">
                  <p className="text-sm text-gray-800">{notification.text}</p>
                  <p className="text-xs text-gray-500">{notification.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;