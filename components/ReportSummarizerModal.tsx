
import React, { useState } from 'react';
import { summarizeIncidentReport } from '../services/geminiService';
import DocumentTextIcon from './icons/DocumentTextIcon';

interface ReportSummarizerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ReportSummarizerModal: React.FC<ReportSummarizerModalProps> = ({ isOpen, onClose }) => {
  const [reportText, setReportText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const exampleReport = `Incident Report: 2024-07-26
Location: Warehouse B, Loading Bay 3
Time: 14:45
Reported by: John Doe (Warehouse Supervisor)

Details:
At approximately 14:45, an employee, Mark Smith, was operating a forklift to move a pallet of chemical drums. While reversing, the forklift's rear wheel slipped on a small, unmarked oil patch on the floor. This caused the forklift to swerve unexpectedly, striking a shelving unit. Two drums from the top shelf were dislodged and fell to the floor. Drum A (containing Sodium Hydroxide) was punctured and began leaking a small amount of its contents. Drum B (containing Isopropyl Alcohol) remained intact.

Immediate Actions Taken:
1. John Doe immediately evacuated the area within a 50-foot radius.
2. The facility's emergency spill response team was activated at 14:48.
3. Mark Smith was assessed by on-site first aid personnel; he reported no injuries but was shaken.
4. The spill team, wearing appropriate PPE (hazmat suits, respirators, chemical-resistant gloves), used a chemical absorbent from the spill kit to contain and neutralize the Sodium Hydroxide leak.
5. The area was cordoned off with warning tape.
6. Ventilation systems in Warehouse B were increased to maximum to disperse any potential fumes.
7. The punctured drum was placed in a secondary containment drum. The floor was cleaned and decontaminated.

Root Cause Analysis (Preliminary):
- The presence of an unmarked oil spill created an unsafe working condition.
- The height of the stacked drums on the top shelf may have contributed to their instability when the rack was struck.

Recommendations:
- Implement a more frequent floor inspection schedule for all warehouse areas.
- Ensure all spills are cleaned and marked immediately.
- Review storage procedures for hazardous materials, considering weight and height limits.
- Provide refresher forklift safety training for all operators, emphasizing hazard identification.
`;

  const handleSummarize = async () => {
    if (!reportText) return;
    setIsLoading(true);
    setError(null);
    setSummary(null);
    try {
      const result = await summarizeIncidentReport(reportText);
      setSummary(result);
    } catch (err) {
      setError('Failed to summarize the report. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleUseExample = () => {
    setReportText(exampleReport);
    setSummary(null);
    setError(null);
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-text-primary flex items-center">
            <DocumentTextIcon className="text-slate-500 mr-2" />
            AI Incident Report Summarizer
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
        </div>
        
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
            <div className="flex flex-col">
                <div className="flex justify-between items-center mb-2">
                    <label htmlFor="report" className="block text-sm font-medium text-gray-700">Paste Incident Report:</label>
                    <button onClick={handleUseExample} className="text-xs text-primary hover:underline">Use Example</button>
                </div>
                <textarea
                    id="report"
                    value={reportText}
                    onChange={e => setReportText(e.target.value)}
                    className="flex-1 w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm"
                    placeholder="Paste your detailed incident report here..."
                />
            </div>
             <div className="flex flex-col">
                <label className="block text-sm font-medium text-gray-700 mb-2">AI Summary:</label>
                <div className="flex-1 w-full p-4 border border-gray-200 bg-gray-50 rounded-md overflow-y-auto">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center h-full space-y-4">
                        <div className="w-10 h-10 border-4 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-text-secondary">Summarizing with Gemini...</p>
                    </div>
                ) : error ? (
                    <div className="text-red-600">{error}</div>
                ) : summary ? (
                    <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: summary }} />
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <p className="text-text-secondary">Summary will appear here.</p>
                    </div>
                )}
                </div>
            </div>
        </div>

        <div className="p-4 border-t border-gray-200 flex justify-end">
            <button onClick={handleSummarize} disabled={isLoading || !reportText} className="px-5 py-2.5 text-sm font-medium text-white bg-slate-600 rounded-md hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading ? 'Summarizing...' : 'Summarize Report'}
            </button>
        </div>
      </div>
    </div>
  );
};

export default ReportSummarizerModal;
