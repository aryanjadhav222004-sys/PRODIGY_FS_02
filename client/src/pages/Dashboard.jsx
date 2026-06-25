import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { employeeService } from '../services/api';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await employeeService.getStats();
        setStats(response.data.data);
      } catch (error) {
        toast.error('Failed to load dashboard stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const StatCard = ({ title, value, icon, color }) => (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      
      <div className="flex-1 ml-64">
        <Header
          title="Dashboard"
          subtitle="Welcome to Employee Management System"
        />

        <div className="p-8">
          {loading ? (
            <div className="flex items-center justify-center h-96">
              <div className="text-2xl font-semibold text-gray-700">Loading...</div>
            </div>
          ) : stats ? (
            <div className="space-y-8">
              {/* Statistics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  title="Total Employees"
                  value={stats.totalEmployees}
                  icon="👥"
                  color="border-blue-500"
                />
                <StatCard
                  title="Active Employees"
                  value={stats.activeEmployees}
                  icon="✅"
                  color="border-green-500"
                />
                <StatCard
                  title="Departments"
                  value={stats.departmentsCount}
                  icon="🏢"
                  color="border-purple-500"
                />
                <StatCard
                  title="On Leave"
                  value={stats.totalEmployees - stats.activeEmployees}
                  icon="🏖️"
                  color="border-orange-500"
                />
              </div>

              {/* Recent Employees Section */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Employees</h2>
                
                {stats.recentEmployees && stats.recentEmployees.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">Department</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">Position</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats.recentEmployees.map((emp) => (
                          <tr key={emp.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-4 px-4 text-gray-800 font-medium">
                              {emp.firstName} {emp.lastName}
                            </td>
                            <td className="py-4 px-4 text-gray-600">{emp.email}</td>
                            <td className="py-4 px-4 text-gray-600">{emp.department}</td>
                            <td className="py-4 px-4 text-gray-600">{emp.position}</td>
                            <td className="py-4 px-4">
                              <span
                                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                  emp.status === 'Active'
                                    ? 'bg-green-100 text-green-800'
                                    : emp.status === 'On Leave'
                                    ? 'bg-orange-100 text-orange-800'
                                    : 'bg-red-100 text-red-800'
                                }`}
                              >
                                {emp.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-gray-600 text-center py-8">No employees yet</p>
                )}
              </div>

              {/* Departments Section */}
              {stats.departments && stats.departments.length > 0 && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Departments</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {stats.departments.map((dept, index) => (
                      <div
                        key={index}
                        className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200"
                      >
                        <p className="text-sm font-semibold text-gray-700">{dept}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-96">
              <div className="text-2xl font-semibold text-gray-700">No data available</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
