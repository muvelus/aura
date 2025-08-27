import React, { useState } from 'react';
import SentimentChart from './SentimentChart';
import MentionCard from './MentionCard';
import { Mention, Sentiment, Project } from '../types';

interface DashboardProps {
    project: Project;
    mentions: Mention[];
    mergedSentimentData: any[];
    sentimentSeriesKeys: any;
    loading: boolean;
}

const StatCard: React.FC<{ title: string; value: string; change?: string; changeType?: 'up' | 'down' }> = ({ title, value, change, changeType }) => (
    <div className="bg-bg-card p-6 rounded-xl shadow-lg">
        <h4 className="text-neutral-medium text-sm font-medium">{title}</h4>
        <p className="text-white text-3xl font-bold mt-2">{value}</p>
        {change && (
            <p className={`text-sm mt-1 flex items-center ${changeType === 'up' ? 'text-positive' : 'text-negative'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {changeType === 'up' ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />}
                </svg>
                {change} vs last week
            </p>
        )}
    </div>
);

const CompetitorStatCard: React.FC<{ name: string }> = ({ name }) => (
    <div className="bg-gray-800/50 p-4 rounded-xl shadow-lg flex-shrink-0 w-64">
        <h4 className="text-brand-secondary text-base font-bold truncate">{name}</h4>
        <div className="mt-2 space-y-2 text-sm">
            <div className="flex justify-between">
                <span className="text-neutral-medium">Sentiment:</span>
                <span className="text-positive font-semibold">68% Pos</span>
            </div>
            <div className="flex justify-between">
                <span className="text-neutral-medium">Mentions:</span>
                <span className="text-white font-semibold">1.2k</span>
            </div>
        </div>
    </div>
);

const locationData: Record<string, string[]> = {
    'USA': ['New York', 'Los Angeles', 'Chicago'],
    'UK': ['London', 'Manchester', 'Edinburgh'],
    'Canada': ['Toronto', 'Vancouver', 'Montreal']
};

const FilterBar: React.FC = () => {
    const [selectedCountry, setSelectedCountry] = useState('');
    const countries = Object.keys(locationData);

    return (
        <div className="bg-bg-card p-3 rounded-xl mb-6 flex items-center space-x-4">
            <span className="text-neutral-light font-semibold">Filter by:</span>
            <select 
                className="bg-gray-700 text-white rounded-md p-2 focus:ring-2 focus:ring-brand-primary border-none"
                onChange={(e) => setSelectedCountry(e.target.value)}
                value={selectedCountry}
            >
                <option value="">Country</option>
                {countries.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select className="bg-gray-700 text-white rounded-md p-2 focus:ring-2 focus:ring-brand-primary border-none" disabled={!selectedCountry}>
                <option value="">City</option>
                {selectedCountry && locationData[selectedCountry].map(city => <option key={city} value={city}>{city}</option>)}
            </select>
            <select className="bg-gray-700 text-white rounded-md p-2 focus:ring-2 focus:ring-brand-primary border-none">
                <option>Age Group</option>
                <option>18-24</option>
                <option>25-34</option>
            </select>
            <input type="date" className="bg-gray-700 text-white rounded-md p-2 focus:ring-2 focus:ring-brand-primary border-none" />
        </div>
    );
};


const Dashboard: React.FC<DashboardProps> = ({ project, mentions, mergedSentimentData, sentimentSeriesKeys, loading }) => {

    const positiveMentions = mentions.filter(m => m.sentiment === Sentiment.POSITIVE).length;
    const negativeMentions = mentions.filter(m => m.sentiment === Sentiment.NEGATIVE).length;
    const totalMentions = mentions.length;
    const positivePercentage = totalMentions > 0 ? ((positiveMentions / totalMentions) * 100).toFixed(0) : '0';

    return (
        <div className="p-8">
            {loading ? (
                <div className="flex justify-center items-center h-96">
                    <svg className="animate-spin h-12 w-12 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <StatCard title="Total Mentions" value={totalMentions.toString()} change="+12%" changeType="up" />
                        <StatCard title="Positive Sentiment" value={`${positivePercentage}%`} change="+5%" changeType="up" />
                        <StatCard title="Negative Mentions" value={negativeMentions.toString()} change="-2%" changeType="down" />
                        <StatCard title="Anomalies Detected" value={mentions.filter(m => m.isAnomaly).length.toString()} />
                    </div>
                     {project.competitorNames.length > 0 && (
                        <div className="mb-8">
                           <h3 className="text-lg font-bold text-white mb-3">Competitor Snapshot</h3>
                           <div className="flex overflow-x-auto space-x-4 pb-4 -mx-2 px-2">
                             {project.competitorNames.map(name => <CompetitorStatCard key={name} name={name} />)}
                           </div>
                        </div>
                    )}
                    <div className="mb-8">
                        <SentimentChart data={mergedSentimentData} seriesKeys={sentimentSeriesKeys} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4">Mentions Feed</h2>
                        <FilterBar />
                        <div className="space-y-4">
                            {mentions.map(mention => (
                                <MentionCard key={mention.id} mention={mention} />
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Dashboard;
