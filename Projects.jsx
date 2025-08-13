import { FiFolder, FiCheckCircle, FiClock, FiAlertCircle } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    { id: 1, name: 'E-commerce Website', client: 'Ali Traders', status: 'completed', deadline: '15 Jun 2023', price: 'PKR 45,000' },
    { id: 2, name: 'Mobile App UI', client: 'Tech Solutions', status: 'in-progress', deadline: '30 Jul 2023', price: 'PKR 35,000' },
    { id: 3, name: 'Portfolio Design', client: 'Creative Studio', status: 'pending', deadline: '10 Aug 2023', price: 'PKR 20,000' },
    { id: 4, name: 'Blog Platform', client: 'Content Writers', status: 'in-progress', deadline: '25 Jul 2023', price: 'PKR 28,000' },
    { id: 5, name: 'Corporate Website', client: 'Business Hub', status: 'completed', deadline: '05 Jun 2023', price: 'PKR 40,000' },
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <FiCheckCircle className="text-green-500" />;
      case 'in-progress': return <FiClock className="text-yellow-500" />;
      case 'pending': return <FiAlertCircle className="text-red-500" />;
      default: return <FiClock className="text-gray-500" />;
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Projects</h1>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="grid grid-cols-12 bg-gray-50 p-4 font-medium">
          <div className="col-span-5">Project</div>
          <div className="col-span-2">Client</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">Deadline</div>
          <div className="col-span-1">Price</div>
        </div>
        
        {projects.map(project => (
          <div key={project.id} className="grid grid-cols-12 p-4 border-b hover:bg-gray-50">
            <div className="col-span-5 flex items-center">
              <FiFolder className="mr-2 text-blue-500" />
              {project.name}
            </div>
            <div className="col-span-2">{project.client}</div>
            <div className="col-span-2 flex items-center">
              {getStatusIcon(project.status)}
              <span className="ml-2 capitalize">{project.status.replace('-', ' ')}</span>
            </div>
            <div className="col-span-2">{project.deadline}</div>
            <div className="col-span-1 font-medium">{project.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;