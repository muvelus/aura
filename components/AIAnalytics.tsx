
import React, { useState } from 'react';
import { Project, EntityType } from '../types';
import { generateAIAnalysis } from '../services/geminiService';

interface AIAnalyticsProps {
  project: Project;
}

const AnalysisCard: React.FC<{ title: string, description: string, onGenerate: () => Promise<string>, children?: React.ReactNode }> = ({ title, description, onGenerate, children }) => {
    const [result, setResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = async () => {
        setIsLoading(true);
        setResult('');
        const res = await onGenerate();
        setResult(res);
        setIsLoading(false);
    };

    return (
        <div className="bg-bg-card p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-neutral-medium mt-1 mb-4">{description}</p>
            {children}
            <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full mt-2 bg-brand-secondary hover:bg-purple-500 text-white font-bold py-2 px-4 rounded-md focus:outline-none focus:shadow-outline transition duration-300 disabled:bg-gray-500 flex items-center justify-center"
            >
                {isLoading ? 'Analyzing...' : 'Generate Analysis'}
            </button>
            {result && !isLoading && (
                 <div className="mt-4 p-4 bg-gray-900 border border-gray-700 rounded-md whitespace-pre-wrap">
                    <p className="text-neutral-light">{result}</p>
                </div>
            )}
        </div>
    );
}

const AIAnalytics: React.FC<AIAnalyticsProps> = ({ project }) => {
  const [brandName, setBrandName] = useState('UrbanStyle Apparels');

  const movieAnalyses = [
    { title: 'Box Office Prediction', type: 'Box Office', description: 'Predict potential box office revenue based on project details.' },
    { title: 'Trending Genre Analysis', type: 'Trending Genre', description: 'Get insights into currently popular film genres.' },
    { title: 'Hit Genre Prediction', type: 'Hit Genre Prediction', description: 'Analyze the potential of the project\'s genre.' },
    { title: 'Best Genre on this Date', type: 'Best Genre on Date', description: 'Discover genres that historically succeeded on this date.' },
    { title: 'Top Box Office on this Date', type: 'Top Box Office on Date', description: 'See top-grossing films released on this date.' },
  ];
  
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-white mb-6">AI Analytics for {project.type}: <span className="text-brand-primary">{project.name}</span></h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {project.type === EntityType.MOVIE ? (
          movieAnalyses.map(analysis => (
            <AnalysisCard 
                key={analysis.type}
                title={analysis.title} 
                description={analysis.description}
                onGenerate={() => generateAIAnalysis(analysis.type, project)}
            />
          ))
        ) : (
          <AnalysisCard
            title="Brand Engagement Prediction"
            description="Predict the reputational impact of a brand partnership."
            onGenerate={() => generateAIAnalysis('Brand Engagement', project, brandName)}
          >
            <input 
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Enter brand name"
                className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 mb-2 text-neutral-light focus:ring-2 focus:ring-brand-primary"
            />
          </AnalysisCard>
        )}
      </div>
    </div>
  );
};

export default AIAnalytics;