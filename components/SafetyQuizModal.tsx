
import React, { useState } from 'react';
import { generateSafetyQuiz } from '../services/geminiService';
import { QuizQuestion } from '../types';
import SparklesIcon from './icons/SparklesIcon';

interface SafetyQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SafetyQuizModal: React.FC<SafetyQuizModalProps> = ({ isOpen, onClose }) => {
  const [topic, setTopic] = useState('Fire Safety');
  const [isLoading, setIsLoading] = useState(false);
  const [quiz, setQuiz] = useState<QuizQuestion[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<{[key: number]: string}>({});
  const [showResults, setShowResults] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setIsLoading(true);
    setError(null);
    setQuiz(null);
    setUserAnswers({});
    setShowResults(false);
    try {
      const result = await generateSafetyQuiz(topic);
      setQuiz(result);
    } catch (err) {
      setError('Failed to generate quiz. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerChange = (questionIndex: number, answer: string) => {
    setUserAnswers(prev => ({...prev, [questionIndex]: answer}));
  };
  
  const calculateScore = () => {
    if(!quiz) return 0;
    let correctAnswers = 0;
    quiz.forEach((q, index) => {
        if(userAnswers[index] === q.answer) {
            correctAnswers++;
        }
    });
    return Math.round((correctAnswers / quiz.length) * 100);
  }

  const resetQuiz = () => {
    setQuiz(null);
    setUserAnswers({});
    setShowResults(false);
    setError(null);
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-text-primary flex items-center">
            <SparklesIcon className="text-secondary mr-2" />
            AI Safety Quiz Generator
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
        </div>
        
        <div className="p-6 overflow-y-auto">
          {!quiz && (
            <div className="space-y-4">
              <label htmlFor="topic" className="block text-sm font-medium text-gray-700">Enter a safety topic:</label>
              <input
                id="topic"
                type="text"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., Electrical Safety, Working at Heights"
              />
              {isLoading && (
                 <div className="flex flex-col items-center justify-center space-y-4 p-8">
                    <div className="w-12 h-12 border-4 border-secondary border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-text-secondary">Generating quiz with Gemini...</p>
                 </div>
              )}
              {error && <div className="text-center text-red-600 bg-red-50 p-4 rounded-md">{error}</div>}
            </div>
          )}

          {quiz && !showResults && (
            <div className="space-y-6">
                <h3 className="text-lg font-semibold text-center">Quiz on: {topic}</h3>
                {quiz.map((q, qIndex) => (
                    <div key={qIndex} className="bg-gray-50 p-4 rounded-lg border">
                        <p className="font-semibold">{qIndex + 1}. {q.question}</p>
                        <div className="mt-3 space-y-2">
                            {q.options.map((option, oIndex) => (
                                <label key={oIndex} className="flex items-center p-2 rounded-md hover:bg-gray-100 cursor-pointer">
                                    <input type="radio" name={`q${qIndex}`} value={option}
                                        checked={userAnswers[qIndex] === option}
                                        onChange={() => handleAnswerChange(qIndex, option)}
                                        className="form-radio h-4 w-4 text-primary focus:ring-primary"
                                    />
                                    <span className="ml-3 text-sm">{option}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
          )}
          {quiz && showResults && (
            <div className="text-center space-y-4">
                <h3 className="text-2xl font-bold">Quiz Results</h3>
                <p className="text-4xl font-bold text-primary">{calculateScore()}%</p>
                <p>You answered {Object.keys(userAnswers).filter(k => userAnswers[parseInt(k)] === quiz[parseInt(k)].answer).length} out of {quiz.length} questions correctly.</p>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-200 flex justify-end space-x-2">
          {!quiz && <button onClick={handleGenerate} disabled={isLoading || !topic} className="px-4 py-2 text-sm font-medium text-white bg-secondary rounded-md hover:bg-cyan-700 disabled:opacity-50">Generate Quiz</button>}
          {quiz && !showResults && <button onClick={() => setShowResults(true)} className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700">Submit</button>}
          {quiz && showResults && <button onClick={resetQuiz} className="px-4 py-2 text-sm font-medium text-white bg-secondary rounded-md hover:bg-cyan-700">New Quiz</button>}
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">Close</button>
        </div>
      </div>
    </div>
  );
};

export default SafetyQuizModal;
