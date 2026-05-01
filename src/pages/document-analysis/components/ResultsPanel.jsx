import React, { useState } from 'react';

function Tab({ id, active, onClick, children }) {
  return (
    <button
      id={id}
      className={`px-4 py-2 text-sm rounded-md ${active ? 'bg-primary text-white' : 'text-gray-700 bg-transparent hover:bg-gray-100'}`}
      onClick={onClick}
      role="tab"
      aria-selected={active}
    >
      {children}
    </button>
  );
}

export default function ResultsPanel({ analysis }) {
  const [active, setActive] = useState('summary');
  const [showPreview, setShowPreview] = useState(false);

  if (!analysis) return (
    <div className="p-6">
      <div className="text-sm text-gray-500">No analysis yet. Upload a document to see results here.</div>
    </div>
  );

  const { name, size } = analysis;

  return (
    <div id="resultsSection" className="results-section">
      <div className="card result-card glass-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Document Analysis Results</h2>
            <p className="text-sm text-gray-600">AI-powered insights from your document</p>
          </div>
          <div className="text-sm text-green-600 font-medium">Analysis Complete</div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mt-4">
          <div className="w-20 h-20 bg-primary/10 rounded-md flex items-center justify-center text-3xl">📄</div>
          <div className="flex-1">
            <div className="text-lg font-medium">{name}</div>
            <div className="text-sm text-gray-600">Analyzed: {new Date().toLocaleDateString()} • {size ? Math.round(size / 1024) + ' KB' : ''}</div>
          </div>
        </div>

        <div className="mt-4">
          <button className="text-sm text-primary hover:underline" onClick={() => setShowPreview((s) => !s)}>
            {showPreview ? 'Hide Original Document' : 'Show Original Document'}
          </button>
        </div>

        {showPreview && (
          <div id="documentPreview" className="document-preview-panel mt-4">
            <div className="h-48 rounded-md bg-gray-50 border border-gray-200 flex items-center justify-center">
              <p className="text-sm text-gray-500">Document preview would appear here</p>
            </div>
          </div>
        )}

        <div className="mt-6">
          <div className="flex flex-wrap gap-2" role="tablist">
            <Tab id="summaryTab" active={active === 'summary'} onClick={() => setActive('summary')}>Summary</Tab>
            <Tab id="simplifiedTab" active={active === 'simplified'} onClick={() => setActive('simplified')}>Simplified</Tab>
            <Tab id="legalTab" active={active === 'legal'} onClick={() => setActive('legal')}>Legal Analysis</Tab>
            <Tab id="entitiesTab" active={active === 'entities'} onClick={() => setActive('entities')}>Entities</Tab>
          </div>

          <div className="mt-4">
            {active === 'summary' && (
              <div className="text-sm text-gray-700">This legal notice has been issued by ABC Legal Services on behalf of their client XYZ Corporation regarding alleged unpaid dues of ₹2,50,000. The notice demands payment within 7 days of receipt, failing which legal proceedings will be initiated.</div>
            )}

            {active === 'simplified' && (
              <div className="text-sm text-gray-700">This is a legal demand letter asking for payment of ₹2,50,000 within 7 days. If not paid, they may file a case in Delhi.</div>
            )}

            {active === 'legal' && (
              <div className="text-sm text-gray-700">Key legal observations: the notice period may be insufficient and some clauses may be legally deficient.</div>
            )}

            {active === 'entities' && (
              <div className="entities-grid grid grid-cols-2 md:grid-cols-3 gap-3">
                <div className="entity-card p-3 bg-gray-50 rounded-md">
                  <div className="text-xs text-gray-500">Sender</div>
                  <div className="font-medium">ABC Legal Services</div>
                </div>
                <div className="entity-card p-3 bg-gray-50 rounded-md">
                  <div className="text-xs text-gray-500">Client</div>
                  <div className="font-medium">XYZ Corporation</div>
                </div>
                <div className="entity-card p-3 bg-gray-50 rounded-md">
                  <div className="text-xs text-gray-500">Amount</div>
                  <div className="font-medium">₹2,50,000</div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="risk-assessment mt-6">
          <div className="risk-header flex items-center justify-between">
            <div className="risk-title font-medium">Risk Assessment</div>
            <div className="risk-percentage text-lg font-semibold text-yellow-600">35%</div>
          </div>

          <div className="risk-meter-container mt-3">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-green-400 via-yellow-400 to-red-400" style={{ width: '35%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

