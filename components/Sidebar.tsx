
import React from 'react';
import ChartBarIcon from './icons/ChartBarIcon';
import UsersIcon from './icons/UsersIcon';
import BookOpenIcon from './icons/BookOpenIcon';

type View = 'dashboard' | 'employees' | 'courses';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  isSidebarOpen: boolean;
  setSidebarOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, isSidebarOpen, setSidebarOpen }) => {
    
  const NavItem: React.FC<{ view: View; label: string; icon: React.ReactNode }> = ({ view, label, icon }) => (
    <li className="mb-2">
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          setCurrentView(view);
          setSidebarOpen(false);
        }}
        className={`flex items-center p-3 rounded-lg transition-colors duration-200 ${
          currentView === view
            ? 'bg-primary text-white shadow-md'
            : 'text-gray-300 hover:bg-teal-700 hover:text-white'
        }`}
      >
        {icon}
        <span className="ml-3 font-medium">{label}</span>
      </a>
    </li>
  );

  return (
    <>
        <div className={`fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setSidebarOpen(false)}></div>
        <aside className={`absolute inset-y-0 left-0 w-64 bg-slate-800 text-white transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out z-30 flex flex-col`}>
            <div className="flex items-center justify-center p-6 border-b border-slate-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <h2 className="ml-3 text-2xl font-bold">HSE Portal</h2>
            </div>
            <nav className="flex-1 p-4">
                <ul>
                    <NavItem view="dashboard" label="Dashboard" icon={<ChartBarIcon />} />
                    <NavItem view="employees" label="Employees" icon={<UsersIcon />} />
                    <NavItem view="courses" label="Courses" icon={<BookOpenIcon />} />
                </ul>
            </nav>
            <div className="p-4 border-t border-slate-700 text-center text-xs text-gray-400">
                <p>&copy; 2024 HSE Management</p>
            </div>
        </aside>
    </>
  );
};

export default Sidebar;
