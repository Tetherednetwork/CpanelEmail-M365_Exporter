
import React from 'react';

const Instructions: React.FC = () => {
    return (
        <div className="bg-slate-800/50 rounded-xl p-6 ring-1 ring-slate-800">
            <h2 className="text-2xl font-bold text-white mb-4">How It Works</h2>
            <ol className="list-decimal list-inside space-y-4 text-slate-300">
                <li>
                    <strong>Export from cPanel:</strong> In cPanel, go to "Email Accounts", select all accounts, and use the export option. Ensure your exported CSV file contains at least the following columns: <code className="bg-slate-900 text-sky-300 px-2 py-1 rounded-md text-sm font-mono">Email</code>, <code className="bg-slate-900 text-sky-300 px-2 py-1 rounded-md text-sm font-mono">Username</code>, and <code className="bg-slate-900 text-sky-300 px-2 py-1 rounded-md text-sm font-mono">Domain</code>.
                </li>
                <li>
                    <strong>Configure Passwords:</strong> Use the options below to either generate secure, random passwords for each user or disable password generation to create passwordless accounts where users must set their own on first login.
                </li>
                <li>
                    <strong>Upload Your CSV:</strong> Drag and drop the exported CSV file into the box below, or click to select the file from your computer.
                </li>
                <li>
                    <strong>Get Your M365 Data:</strong> The tool will instantly convert your file into two formats:
                    <ul className="list-disc list-inside ml-6 mt-2 space-y-1 text-slate-400">
                        <li>A new <strong className="text-slate-300">CSV file</strong>, correctly formatted for Microsoft 365's bulk user import.</li>
                        <li>A <strong className="text-slate-300">PowerShell script</strong> to create and license each user automatically.</li>
                    </ul>
                </li>
                <li>
                    <strong>Import to Microsoft 365:</strong> Use your preferred method (CSV import or PowerShell) to create the mailboxes in your M365 tenant.
                </li>
            </ol>
             <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-lg text-sm">
                <p><strong className="font-semibold">Important:</strong> If using the PowerShell script, remember to update the <code className="font-mono bg-slate-900 px-1 py-0.5 rounded">YOUR_LICENSE_SKU_HERE</code> placeholder with your actual M365 license SKU.</p>
            </div>
        </div>
    );
};

export default Instructions;
