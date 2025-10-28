
import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import StatCard from './StatCard';
import { EMPLOYEES, COURSES } from '../constants';
import SparklesIcon from './icons/SparklesIcon';
import ClipboardIcon from './icons/ClipboardIcon';
import DocumentTextIcon from './icons/DocumentTextIcon';
import TrainingPlanModal from './TrainingPlanModal';
import SafetyQuizModal from './SafetyQuizModal';
import ReportSummarizerModal from './ReportSummarizerModal';

const Dashboard: React.FC = () => {
  const [isPlanModalOpen, setPlanModalOpen] = useState(false);
  const [isQuizModalOpen, setQuizModalOpen] = useState(false);
  const [isSummarizerModalOpen, setSummarizerModalOpen] = useState(false);
  const [selectedRoleForPlan, setSelectedRoleForPlan] = useState('');

  const totalEmployees = EMPLOYEES.length;
  const totalCourses = COURSES.length;

  const trainingStatus = EMPLOYEES.flatMap(e => e.trainingRecords).reduce(
    (acc, record) => {
      acc[record.status] = (acc[record.status] || 0) + 1;
      return acc;
    },
    {} as { [key: string]: number }
  );

  const completionRate = Math.round(
    ((trainingStatus['Completed'] || 0) / (Object.values(trainingStatus).reduce((a, b) => a + b, 0) || 1)) * 100
  );

  const pieData = [
    { name: 'Completed', value: trainingStatus['Completed'] || 0 },
    { name: 'In Progress', value: trainingStatus['In Progress'] || 0 },
    { name: 'Overdue', value: trainingStatus['Overdue'] || 0 },
  ];

  const COLORS = ['#10b981', '#f59e0b', '#ef4444'];
  
  const handleGeneratePlanClick = () => {
    // In a real app, you might pick a common role or let the user select one.
    setSelectedRoleForPlan('Site Engineer');
    setPlanModalOpen(true);
  }

  return (
    <div className="space-y-6">
       <TrainingPlanModal isOpen={isPlanModalOpen} onClose={() => setPlanModalOpen(false)} role={selectedRoleForPlan} />
       <SafetyQuizModal isOpen={isQuizModalOpen} onClose={() => setQuizModalOpen(false)} />
       <ReportSummarizerModal isOpen={isSummarizerModalOpen} onClose={() => setSummarizerModalOpen(false)} />


      {/* AI Tools Section */}
      <div className="bg-surface p-6 rounded-xl shadow-lg border border-gray-200">
        <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center">
            <SparklesIcon className="text-primary mr-2"/>
            AI-Powered HSE Tools
        </h2>
        <p className="text-text-secondary mb-6">Leverage AI to streamline your HSE processes.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button onClick={handleGeneratePlanClick} className="flex flex-col items-center justify-center p-6 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors duration-200 text-center">
                <ClipboardIcon className="text-primary mb-2"/>
                <span className="font-semibold text-primary">Generate Training Plan</span>
                <span className="text-sm text-text-secondary mt-1">Create a role-based training plan instantly.</span>
            </button>
            <button onClick={() => setQuizModalOpen(true)} className="flex flex-col items-center justify-center p-6 bg-cyan-50 hover:bg-cyan-100 rounded-lg transition-colors duration-200 text-center">
                <SparklesIcon className="text-secondary mb-2"/>
                <span className="font-semibold text-secondary">Create Safety Quiz</span>
                <span className="text-sm text-text-secondary mt-1">Generate a quick quiz on any safety topic.</span>
            </button>
            <button onClick={() => setSummarizerModalOpen(true)} className="flex flex-col items-center justify-center p-6 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors duration-200 text-center">
                <DocumentTextIcon className="text-slate-500 mb-2"/>
                <span className="font-semibold text-slate-600">Summarize Incident Report</span>
                 <span className="text-sm text-text-secondary mt-1">Get key insights from long reports in seconds.</span>
            </button>
        </div>
      </div>

      {/* Stats and Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <StatCard title="Total Employees" value={totalEmployees.toString()} />
          <StatCard title="Total Courses" value={totalCourses.toString()} />
          <StatCard title="Completion Rate" value={`${completionRate}%`} />
        </div>
        <div className="lg:col-span-2 bg-surface p-6 rounded-xl shadow-lg border border-gray-200">
          <h2 className="text-xl font-bold text-text-primary mb-4">Training Status Overview</h2>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" labelLine={false} outerRadius={120} fill="#8884d8" dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} records`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
