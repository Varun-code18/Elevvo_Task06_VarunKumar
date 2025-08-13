import { FiBriefcase, FiDollarSign, FiClock, FiCheckCircle } from 'react-icons/fi';
import SummaryCard from '../components/SummaryCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Overview = () => {
  const monthlyEarnings = [
    { name: 'Jan', earnings: 25000 },
    { name: 'Feb', earnings: 18000 },
    { name: 'Mar', earnings: 32000 },
    { name: 'Apr', earnings: 28000 },
    { name: 'May', earnings: 41000 },
    { name: 'Jun', earnings: 35000 },
  ];

  const recentActivities = [
    { id: 1, project: 'E-commerce Site', action: 'Completed', time: '2 hours ago' },
    { id: 2, project: 'Blog Design', action: 'Payment Received', time: '1 day ago' },
    { id: 3, project: 'Portfolio Website', action: 'Started', time: '3 days ago' },
    { id: 4, project: 'Mobile App UI', action: 'Submitted', time: '1 week ago' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <SummaryCard 
          title="Total Projects" 
          value="12" 
          icon={<FiBriefcase size={24} />} 
          color="bg-blue-500" 
        />
        <SummaryCard 
          title="Total Earnings" 
          value="PKR 124,500" 
          icon={<FiDollarSign size={24} />} 
          color="bg-green-500" 
        />
        <SummaryCard 
          title="Tasks Due" 
          value="3" 
          icon={<FiClock size={24} />} 
          color="bg-yellow-500" 
        />
        <SummaryCard 
          title="Completed" 
          value="8" 
          icon={<FiCheckCircle size={24} />} 
          color="bg-purple-500" 
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Monthly Earnings</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyEarnings}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`PKR ${value}`, 'Earnings']} />
                <Bar dataKey="earnings" fill="#4f46e5" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivities.map(activity => (
              <div key={activity.id} className="flex items-start pb-4 border-b last:border-0">
                <div className="bg-blue-100 p-2 rounded-full mr-3">
                  <FiBriefcase className="text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">{activity.project}</p>
                  <p className="text-sm text-gray-500">{activity.action} • {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;