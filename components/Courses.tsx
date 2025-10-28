
import React from 'react';
import { COURSES } from '../constants';
import { Course } from '../types';

const CategoryBadge: React.FC<{ category: Course['category'] }> = ({ category }) => {
    const baseClasses = 'px-3 py-1 text-xs font-medium rounded-full inline-block';
    const colorClasses = {
      Safety: 'bg-red-100 text-red-800',
      Health: 'bg-blue-100 text-blue-800',
      Environment: 'bg-green-100 text-green-800',
      General: 'bg-gray-100 text-gray-800',
    };
    return <span className={`${baseClasses} ${colorClasses[category]}`}>{category}</span>;
  };

const Courses: React.FC = () => {
  return (
    <div className="bg-surface p-6 rounded-xl shadow-lg border border-gray-200">
        <h2 className="text-2xl font-bold text-text-primary mb-6">Available HSE Courses</h2>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {COURSES.map(course => (
                    <tr key={course.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{course.name}</div>
                            <div className="text-sm text-gray-500">{course.id}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                            <CategoryBadge category={course.category} />
                        </td>
                        <td className="px-6 py-4">
                            <p className="text-sm text-gray-700 max-w-md">{course.description}</p>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{course.durationHours} hours</td>
                    </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  );
};

export default Courses;
