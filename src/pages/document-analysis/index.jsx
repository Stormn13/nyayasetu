import React, { useEffect, useState } from 'react';
import UploadForm from './components/UploadForm';
import ResultsPanel from './components/ResultsPanel';
import Header from '../../components/ui/Header';

const DocumentAnalysis = () => {
  useEffect(() => {
    const prev = document.title;
    document.title = 'Document Analysis - NyaySetu';
    return () => { document.title = prev; };
  }, []);

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyzeStart = ({ file, name, size }) => {
    setLoading(true);
    setAnalysis(null);

    // Simulate analysis delay
    setTimeout(() => {
      setAnalysis({ name, size });
      setLoading(false);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="w-full">
        <div className="min-h-[70vh] flex items-start justify-center py-12 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-3xl">
            <div className="bg-background p-6 rounded-xl shadow-sm">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold">Document Analysis</h1>
                <p className="text-sm text-gray-600">Upload legal documents for AI-powered analysis and simplified explanation</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <UploadForm onAnalyzeStart={handleAnalyzeStart} />

                  {loading && (
                    <div className="mt-4 card p-4">
                      <div className="pulse-loader mx-auto mb-2" />
                      <p className="text-center text-sm text-gray-600">Analyzing document — this may take a few seconds</p>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-1">
                  <ResultsPanel analysis={analysis} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DocumentAnalysis;
