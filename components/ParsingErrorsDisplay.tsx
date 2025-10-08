import React from 'react';
import { ParsingError } from '../types';

interface ParsingErrorsDisplayProps {
    errors: ParsingError[];
}

const ParsingErrorsDisplay: React.FC<ParsingErrorsDisplayProps> = ({ errors }) => {
    return (
        <div className="bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-lg p-6 mb-8 animate-fade-in" role="alert">
            <div className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-4 text-amber-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                    <h3 className="font-bold text-lg text-amber-200 mb-2">Parsing Issues Found</h3>
                    <p className="text-sm mb-4">
                        The following {errors.length} row{errors.length > 1 ? 's' : ''} from your CSV could not be processed and were skipped. 
                        {errors.length > 0 && ' Any valid entries have been processed.'}
                    </p>
                    <div className="max-h-60 overflow-y-auto font-mono text-xs bg-slate-900/50 p-3 rounded ring-1 ring-amber-500/20">
                        <table className="w-full text-left">
                            <thead className="text-amber-300">
                                <tr className="border-b border-amber-500/30">
                                    <th className="p-2 font-semibold">Row</th>
                                    <th className="p-2 font-semibold">Reason</th>
                                    <th className="p-2 font-semibold">Original Data</th>
                                </tr>
                            </thead>
                            <tbody>
                                {errors.map((error, index) => (
                                    <tr key={index} className="border-b border-slate-700 last:border-b-0">
                                        <td className="p-2 align-top">{error.rowNumber}</td>
                                        <td className="p-2 align-top text-amber-200">{error.message}</td>
                                        <td className="p-2 align-top break-all opacity-80"><code>{error.line}</code></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ParsingErrorsDisplay;
