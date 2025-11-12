import React from 'react';
import { AnalysisResult } from '../types';

interface SuggestionsPanelProps {
  result: AnalysisResult | null;
  error: string | null;
}

const SuggestionCard: React.FC<{ suggestion: AnalysisResult['suggestions'][0] }> = ({ suggestion }) => {
  const scaleColor = {
    small: 'bg-green-500',
    medium: 'bg-yellow-500',
    large: 'bg-red-500',
  }[suggestion.recommendedScale];

  return (
    <div className="bg-gray-700 rounded-lg p-4">
      <div className="flex justify-between items-start">
        <h4 className="text-lg font-semibold text-white capitalize">{suggestion.type}</h4>
        <span className={`px-2 py-1 text-xs font-bold text-white rounded-full ${scaleColor}`}>
          {suggestion.recommendedScale}
        </span>
      </div>
      <p className="text-gray-300 mt-2 text-sm">{suggestion.reasoning}</p>
    </div>
  );
};

export const SuggestionsPanel: React.FC<SuggestionsPanelProps> = ({ result, error }) => {
  if (error) {
    return (
      <div className="bg-gray-800 p-6 shadow-lg rounded-lg">
        <h3 className="text-xl font-bold text-red-400 mb-2">Analysis Failed</h3>
        <p className="text-red-300">{error}</p>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  return (
    <div className="bg-gray-800/80 backdrop-blur-sm p-4 md:p-6 max-h-64 overflow-y-auto rounded-lg shadow-lg">
      <h3 className="text-xl font-bold text-indigo-400 mb-2">Analysis Summary</h3>
      <p className="text-gray-300 mb-4 text-base">{result.summary}</p>

      {result.suggestions.length > 0 && (
        <>
          <h4 className="text-lg font-semibold text-white mb-3">Opportunities Found</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {result.suggestions.map((s, i) => (
              <SuggestionCard key={i} suggestion={s} />
            ))}
          </div>
        </>
      )}

      {result.suggestions.length === 0 && (
         <div className="text-center py-4 bg-gray-700 rounded-lg">
            <p className="text-gray-300">No specific business opportunities were identified in this area based on the current criteria.</p>
         </div>
      )}
    </div>
  );
};