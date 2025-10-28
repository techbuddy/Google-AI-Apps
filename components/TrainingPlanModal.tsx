
import React, { useState, useEffect, useCallback } from 'react';
import { generateTrainingPlan } from '../services/geminiService';
import { GeneratedPlanItem } from '../types';
import SparklesIcon from './icons/SparklesIcon';

interface TrainingPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: string;
}

const TrainingPlanModal: React.FC<TrainingPlanModalProps> = ({ isOpen, onClose, role }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<GeneratedPlanItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchPlan = useCallback(async () => {
    if (!role) return;
    setIsLoading(true);
    setError(null);
    setPlan(null);
    try {
      const result = await generateTrainingPlan(role);
      setPlan(result);
    } catch (err) {
      setError('Failed to generate training plan. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [role]);

  useEffect(() => {
    if (isOpen) {
      fetchPlan();
    }
  }, [isOpen, fetchPlan]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-text-primary flex items-center">
            <SparklesIcon className="text-primary mr-2" />
            AI-Generated Training Plan for: <span className="text-primary ml-2">{role}</span>
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
        </div>
        
        <div className="p-6 overflow-y-auto">
          {isLoading && (
            <div className="flex flex-col items-center justify-center space-y-4 p-8">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-text-secondary">Generating plan with Gemini...</p>
            </div>
          )}
          {error && <div className="text-center text-red-600 bg-red-50 p-4 rounded-md">{error}</div>}
          {plan && (
            <div className="space-y-4">
              <p className="text-text-secondary">Here is a suggested training plan based on the typical responsibilities of a <span className="font-semibold">{role}</span>.</p>
              <ul className="space-y-3">
                {plan.map((item, index) => (
                  <li key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <h4 className="font-semibold text-md text-primary">{item.courseName}</h4>
                    <p className="text-sm text-text-secondary mt-1">{item.reason}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-200 flex justify-end space-x-2">
            <button onClick={fetchPlan} disabled={isLoading} className="px-4 py-2 text-sm font-medium text-primary bg-primary/10 rounded-md hover:bg-primary/20 disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading ? 'Regenerating...' : 'Regenerate'}
            </button>
            <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary-focus">
                Close
            </button>
        </div>
      </div>
    </div>
  );
};

export default TrainingPlanModal;
