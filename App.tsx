import React, { useState, useCallback } from 'react';
import { CPanelMailbox, M365Mailbox, PasswordOptions, ParsingError } from './types';
import { parseCPanelCsv, transformToM365, generateM365Csv, generatePowerShellScript } from './services/csvProcessor';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import ResultDisplay from './components/ResultDisplay';
import Instructions from './components/Instructions';
import Footer from './components/Footer';
import PasswordOptionsComponent from './components/PasswordOptions';
import ParsingErrorsDisplay from './components/ParsingErrorsDisplay';

const App: React.FC = () => {
    const [cpanelData, setCPanelData] = useState<CPanelMailbox[] | null>(null);
    const [m365Data, setM365Data] = useState<M365Mailbox[] | null>(null);
    const [fileName, setFileName] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [parsingErrors, setParsingErrors] = useState<ParsingError[] | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [outputType, setOutputType] = useState<'csv' | 'powershell'>('csv');
    const [passwordOptions, setPasswordOptions] = useState<PasswordOptions>({
        generate: true,
        length: 14,
        includeNumbers: true,
        includeSymbols: true,
        includeUppercase: true,
        includeLowercase: true,
    });

    const handleFileProcessed = useCallback((content: string, name: string) => {
        setIsLoading(true);
        setError(null);
        setParsingErrors(null);
        setFileName(name);
        try {
            const { validData, errors } = parseCPanelCsv(content);

            if (errors.length > 0) {
                setParsingErrors(errors);
            }

            if (validData.length === 0) {
                throw new Error("No valid mailboxes found to process. Please review the issues listed and your CSV file.");
            }
            
            setCPanelData(validData);
            const transformedData = transformToM365(validData, passwordOptions);
            setM365Data(transformedData);
        } catch (err) {
            if (err instanceof Error) {
                setError(`Error processing file: ${err.message}`);
            } else {
                setError('An unknown error occurred.');
            }
            // Reset data state on error
            setCPanelData(null);
            setM365Data(null);
        } finally {
            setIsLoading(false);
        }
    }, [passwordOptions]);

    const handleReset = () => {
        setCPanelData(null);
        setM365Data(null);
        setFileName(null);
        setError(null);
        setParsingErrors(null);
        setIsLoading(false);
    };

    const m365CsvContent = m365Data ? generateM365Csv(m365Data) : '';
    const powerShellScript = m365Data ? generatePowerShellScript(m365Data) : '';

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col font-sans">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
                <div className="max-w-4xl mx-auto">
                    {error && (
                        <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
                            <strong className="font-bold">Oops!</strong>
                            <span className="block sm:inline ml-2">{error}</span>
                        </div>
                    )}

                    {parsingErrors && (
                        <ParsingErrorsDisplay errors={parsingErrors} />
                    )}

                    {!m365Data && !isLoading && (
                        <>
                            <Instructions />
                            <PasswordOptionsComponent options={passwordOptions} setOptions={setPasswordOptions} />
                            <FileUpload onFileProcessed={handleFileProcessed} isLoading={isLoading} />
                        </>
                    )}

                    {isLoading && (
                        <div className="text-center p-10">
                            <svg className="animate-spin h-10 w-10 text-sky-400 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <p className="mt-4 text-lg text-slate-400">Processing {fileName}...</p>
                        </div>
                    )}
                    
                    {m365Data && (
                        <ResultDisplay
                            m365Data={m365Data}
                            outputType={outputType}
                            setOutputType={setOutputType}
                            m365CsvContent={m365CsvContent}
                            powerShellScript={powerShellScript}
                            onReset={handleReset}
                            fileName={fileName || ''}
                        />
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;
