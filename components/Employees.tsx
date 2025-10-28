import React, { useState } from 'react';
import { EMPLOYEES } from '../constants';
import { Employee, TrainingRecord } from '../types';
import SparklesIcon from './icons/SparklesIcon';
import TrainingPlanModal from './TrainingPlanModal';

const StatusBadge: React.FC<{ status: TrainingRecord['status'] }> = ({ status }) => {
  const baseClasses = 'px-2.5 py-1 text-xs font-semibold rounded-full';
  const colorClasses = {
    Completed: 'bg-green-100 text-green-800',
    'In Progress': 'bg-yellow-100 text-yellow-800',
    Overdue: 'bg-red-100 text-red-800',
  };
  return <span className={`${baseClasses} ${colorClasses[status]}`}>{status}</span>;
};

const EmployeeDetails: React.FC<{ employee: Employee }> = ({ employee }) => {
    const [isPlanModalOpen, setPlanModalOpen] = useState(false);

    return (
    <>
      <TrainingPlanModal isOpen={isPlanModalOpen} onClose={() => setPlanModalOpen(false)} role={employee.role} />
      <div className="bg-surface p-6 rounded-xl shadow-lg border border-gray-200">
        <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
          <img src={employee.avatarUrl} alt={employee.name} className="w-24 h-24 rounded-full object-cover border-4 border-gray-200" />
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-2xl font-bold text-text-primary">{employee.name}</h2>
            <p className="text-md text-text-secondary">{employee.role} - {employee.department}</p>
             <button onClick={() => setPlanModalOpen(true)} className="mt-4 inline-flex items-center px-4 py-2 bg-primary text-white text-sm font-medium rounded-md hover:bg-primary-focus focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors">
                <SparklesIcon className="w-4 h-4 mr-2" />
                Generate AI Training Plan
            </button>
          </div>
        </div>
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Training Records</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Completed</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expires</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {employee.trainingRecords.map(record => (
                  <tr key={record.courseId}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{record.courseName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm"><StatusBadge status={record.status} /></td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.completionDate ? record.completionDate : <span className="text-gray-400 italic">N/A</span>}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.expiryDate ? record.expiryDate : <span className="text-gray-400 italic">N/A</span>}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.score ? `${record.score}%` : <span className="text-gray-400 italic">N/A</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
    );
};

const Employees: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(EMPLOYEES[0]);

  const filteredEmployees = EMPLOYEES.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      <div className="lg:col-span-1 bg-surface rounded-xl shadow-lg border border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
            <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
        </div>
        <ul className="flex-1 overflow-y-auto">
          {filteredEmployees.map(employee => (
            <li key={employee.id} onClick={() => setSelectedEmployee(employee)}
                className={`flex items-center p-4 cursor-pointer transition-colors duration-200 ${selectedEmployee?.id === employee.id ? 'bg-teal-50' : 'hover:bg-gray-50'}`}>
              <img src={employee.avatarUrl} alt={employee.name} className="w-12 h-12 rounded-full object-cover mr-4" />
              <div>
                <p className="font-semibold text-text-primary">{employee.name}</p>
                <p className="text-sm text-text-secondary">{employee.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-2">
        {selectedEmployee ? <EmployeeDetails employee={selectedEmployee} /> : <div className="flex items-center justify-center h-full bg-surface rounded-xl shadow-lg"><p>Select an employee to see details.</p></div>}
      </div>
    </div>
  );
};

export default Employees;