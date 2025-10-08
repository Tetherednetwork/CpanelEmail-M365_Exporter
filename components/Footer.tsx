
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900 border-t border-slate-800 mt-12">
            <div className="container mx-auto px-4 py-6 text-center text-slate-500">
                <p>&copy; {new Date().getFullYear()} Mailbox Migration Tools. All rights reserved.</p>
                <p className="text-sm mt-1">This is a utility tool. Always verify generated data before use in production.</p>
            </div>
        </footer>
    );
};

export default Footer;
