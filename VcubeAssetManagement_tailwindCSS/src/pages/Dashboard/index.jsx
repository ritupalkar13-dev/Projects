import React, { useEffect} from 'react';
// import { mainMenuItems } from '../../data/mockData';
import { viewTopTodayEnquires } from '../../services/enquiries';
import AssetsGrowthChart from '../../components/AssetsGrowthChart';
import MaintenanceChart from '../../components/MaintenanceChart';
import AssetCategoryChart from '../../components/AssetCategoryChart';
// import { useGlobalContext } from '../../context/GlobalProvider';
// import { useNavigate } from "react-router-dom"; 
import Tasks from '../Tasks';
  

const Dashboard = () => {
  // const filteredMenuItems = mainMenuItems.filter(item => item.label !== 'Home');
  // const { showToast, setTodayEnquiries, closeModal } = useGlobalContext();
  // const [tasks, setTasks] = useState([]);

  // const navigate = useNavigate();

  useEffect(() => { 
    fetchTopTodayEnquires();
  }, []);

  const fetchTopTodayEnquires = async () => {
    try {
      const response = await viewTopTodayEnquires();
      setTodayEnquiries(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  // const handleEnquiriesRefresh = () => {
  //   fetchTopTodayEnquires();
  // };

  
  // const handleAddStudentEnquiry = (newCrane) => {
  //   showToast("Added Successful!", "New enquiry details are added successfully!");
  //   closeModal();
  // };

  // const handleMore = () => {
  //   navigate("/student-enquiries");
  // };

  // const handleRowClick = (id) => {
  //   navigate(`/view-enquiry/${id}`);
  // };

  // const addTask = (newTask) => {
  //   setTasks([...tasks, newTask]);
  // };

  // const updateTaskStatus = (taskId, status) => {
  //   setTasks(tasks.map(task => 
  //     task.id === taskId ? { ...task, status } : task
  //   ));
  // };

  return (
    <div className="p-4 mt-2">
      <div className="flex gap-4 justify-between"> 
        <div className="flex-col w-full bg-white rounded-md shadow-sm border border-gray-200 p-4">
          <h2 className="text-sm text-gray-400">Total Assets</h2>

        </div>
        <div className="flex-col w-full bg-white rounded-md shadow-sm border border-gray-200 p-4">
            <h2 className="text-sm text-gray-400">Total Value</h2>
        </div>
        <div className="flex-col w-full bg-white rounded-md shadow-sm border border-gray-200 p-4">
          <h2 className="text-sm text-gray-400">Assigned Assets</h2>
        </div>
        <div className="flex-col w-full bg-white rounded-md shadow-sm border border-gray-200 p-4">
          <h2 className="text-sm text-gray-400">Total Emplyoee</h2>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="grid">
          <div className="bg-white rounded-md shadow-sm border border-gray-200">
            <div className="flex items-center justify-between px-4 py-3">
              <h3 className="font-semibold text-gray-800">Asset Growth Trend</h3>
            </div>
            <AssetsGrowthChart />
          </div>    
        </div>
        <div className="grid">
          <div className="bg-white rounded-md shadow-sm border border-gray-200">
            <div className="flex items-center justify-between px-4 py-3">
              <h3 className="font-semibold text-gray-800">Asset Distribution by Category</h3>
            </div>
            <AssetCategoryChart />
          </div>
        </div>
        <div className="grid">
          <div className="bg-white rounded-md shadow-sm border border-gray-200">
            <div className="flex items-center justify-between px-4 py-3">
              <h3 className="font-semibold text-gray-800">Maintenance Status</h3>
            </div>  
            <div className="md:col-span-2">
              <MaintenanceChart />
            </div>
          </div>
        </div>
        <div className="grid">
          <div className="bg-white rounded-md shadow-sm border border-gray-200">
            <div className="flex items-center justify-between px-4 py-3">
              <h3 className="font-semibold text-gray-800">Quick Overview</h3>
            </div>
            <Tasks/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
