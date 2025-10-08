
import React, { useState } from 'react';
import { M365Mailbox } from '../types';

interface ResultDisplayProps {
    m365Data: M365Mailbox[];
    outputType: 'csv' | 'powershell';
    setOutputType: (type: 'csv' | 'powershell') => void;
    m365CsvContent: string;
    powerShellScript: string;
    onReset: () => void;
    fileName: string;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({
    m365Data,
    outputType,
    setOutputType,
    m365CsvContent,
    powerShellScript,
    onReset,
    fileName
}) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        const contentToCopy = outputType === 'csv' ? m365CsvContent : powerShellScript;
        navigator.clipboard.writeText(contentToCopy).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };
    
    const handleDownload = () => {
        const blob = new Blob([m365CsvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", "m365_import.csv");
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };
    
    const TabButton = ({ type, label }: { type: 'csv' | 'powershell', label: string }) => (
        <button
            onClick={() => setOutputType(type)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${outputType === type ? 'bg-sky-500 text-white' : 'bg-slate-700 hover:bg-slate-600 text-slate-300'}`}
        >
            {label}
        </button>
    );

    return (
        <div className="bg-slate-800/50 rounded-xl shadow-lg p-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white">Conversion Successful</h2>
                    <p className="text-slate-400 mt-1">Processed <span className="font-semibold text-sky-400">{m365Data.length} mailboxes</span> from <span className="font-semibold text-slate-300">{fileName}</span>.</p>
                </div>
                <button onClick={onReset} className="px-4 py-2 text-sm font-semibold bg-slate-600 hover:bg-slate-500 rounded-lg transition-colors flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 11.664 0l3.181-3.183m-11.664 0-3.181 3.183" />
                    </svg>
                    Start Over
                </button>
            </div>
            
            <div className="flex items-center justify-between mb-4">
                 <div className="flex space-x-2 p-1 bg-slate-900 rounded-lg">
                    <TabButton type="csv" label="M365 CSV" />
                    <TabButton type="powershell" label="PowerShell" />
                </div>
                <div>
                     {outputType === 'csv' && (
                        <button onClick={handleDownload} className="px-4 py-2 text-sm font-semibold bg-green-600 hover:bg-green-500 rounded-lg transition-colors flex items-center gap-2">
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>
                            Download CSV
                        </button>
                    )}
                    {outputType === 'powershell' && (
                        <button onClick={handleCopy} className="px-4 py-2 text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a2.25 2.25 0 0 1-2.25 2.25h-1.5a2.25 2.25 0 0 1-2.25-2.25v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" /></svg>
                            {copied ? 'Copied!' : 'Copy Script'}
                        </button>
                    )}
                </div>
            </div>

            <pre className="w-full bg-slate-900 rounded-lg p-4 text-sm text-slate-300 overflow-x-auto h-96 font-mono ring-1 ring-slate-700">
                <code>
                    {outputType === 'csv' ? m365CsvContent : powerShellScript}
                </code>
            </pre>
        </div>
    );
};

export default ResultDisplay;
