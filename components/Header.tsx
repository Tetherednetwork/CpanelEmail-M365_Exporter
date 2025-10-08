
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-slate-900/70 backdrop-blur-sm border-b border-slate-800 sticky top-0 z-10">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center gap-3">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-sky-400">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                    </svg>
                    <h1 className="text-xl md:text-2xl font-bold text-white">cPanel to M365 Exporter</h1>
                </div>
            </div>
        </header>
    );
};

export default Header;
