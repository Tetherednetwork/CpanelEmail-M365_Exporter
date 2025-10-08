
import React, { useMemo } from 'react';
import { PasswordOptions } from '../types';

interface PasswordOptionsProps {
    options: PasswordOptions;
    setOptions: (options: PasswordOptions) => void;
}

const PasswordOptionsComponent: React.FC<PasswordOptionsProps> = ({ options, setOptions }) => {
    
    const handleToggleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setOptions({ ...options, generate: e.target.checked });
    };

    const handleOptionChange = (key: keyof PasswordOptions, value: any) => {
        setOptions({ ...options, [key]: value });
    };

    const minLength = useMemo(() => {
        return [options.includeLowercase, options.includeUppercase, options.includeNumbers, options.includeSymbols].filter(Boolean).length || 1;
    }, [options.includeLowercase, options.includeUppercase, options.includeNumbers, options.includeSymbols]);
    
    if (options.length < minLength) {
        handleOptionChange('length', minLength);
    }

    const Checkbox = ({ id, label, checked, disabled }: { id: keyof PasswordOptions, label: string, checked: boolean, disabled?: boolean }) => (
        <label htmlFor={id} className={`flex items-center space-x-2 ${disabled ? 'cursor-not-allowed text-slate-500' : 'cursor-pointer text-slate-300'}`}>
            <input
                type="checkbox"
                id={id}
                checked={checked}
                disabled={disabled}
                onChange={(e) => handleOptionChange(id, e.target.checked)}
                className="h-4 w-4 rounded border-slate-500 bg-slate-700 text-sky-500 focus:ring-sky-500"
            />
            <span>{label}</span>
        </label>
    );

    return (
        <div className="bg-slate-800/50 rounded-xl p-6 ring-1 ring-slate-800 mt-8">
            <h2 className="text-xl font-bold text-white mb-4">Password Generation Options</h2>
            
            <div className="flex items-center justify-between bg-slate-900/50 p-4 rounded-lg">
                <label htmlFor="generate-passwords-toggle" className="font-semibold text-slate-200">
                    Generate Random Passwords
                </label>
                <div className="relative inline-block w-12 align-middle select-none transition duration-200 ease-in">
                    <input 
                        type="checkbox" 
                        name="toggle" 
                        id="generate-passwords-toggle" 
                        checked={options.generate}
                        onChange={handleToggleChange}
                        className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                    />
                    <label htmlFor="generate-passwords-toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-600 cursor-pointer"></label>
                </div>
            </div>
            
            <div className={`transition-all duration-300 ease-in-out overflow-hidden ${options.generate ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0 mt-0'}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="pw-length" className="block text-sm font-medium text-slate-300 mb-2">
                            Password Length: <span className="font-bold text-sky-400">{options.length}</span>
                        </label>
                        <input
                            type="range"
                            id="pw-length"
                            min={minLength}
                            max="32"
                            value={options.length}
                            onChange={(e) => handleOptionChange('length', parseInt(e.target.value, 10))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Checkbox id="includeUppercase" label="Uppercase (A-Z)" checked={options.includeUppercase} />
                        <Checkbox id="includeLowercase" label="Lowercase (a-z)" checked={options.includeLowercase} />
                        <Checkbox id="includeNumbers" label="Numbers (0-9)" checked={options.includeNumbers} />
                        <Checkbox id="includeSymbols" label="Symbols (!@#...)" checked={options.includeSymbols} />
                    </div>
                </div>
            </div>

            {!options.generate && (
                <div className="mt-4 p-3 bg-sky-500/10 border border-sky-500/30 text-sky-300 rounded-lg text-sm">
                    <p>Password generation is disabled. The 'Password' column in the CSV will be left blank for you to fill in manually. The PowerShell script will create users that must set a password on first login.</p>
                </div>
            )}
        </div>
    );
};

export default PasswordOptionsComponent;
