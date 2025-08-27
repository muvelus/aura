import React, { useState, useEffect, useCallback } from 'react';
import { generateCrisisResponse } from '../services/geminiService';
import { fetchCrisisTweets } from '../services/mockApi';
import { CrisisTweet } from '../types';
import { TwitterIcon } from './icons';


const CrisisTweetCard: React.FC<{ tweet: CrisisTweet }> = ({ tweet }) => {
    const [reply, setReply] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [replyVisible, setReplyVisible] = useState(false);

    const handleGenerateReply = useCallback(async () => {
        setIsGenerating(true);
        const suggestion = await generateCrisisResponse('reply', tweet.content);
        setReply(suggestion);
        setIsGenerating(false);
        if (!replyVisible) {
            setReplyVisible(true);
        }
    }, [tweet, replyVisible]);

    const handlePostReply = () => {
        alert(`Reply posted for tweet ${tweet.id}! (Simulation)`);
        setReplyVisible(false);
        setReply('');
    };

    return (
        <div className="bg-bg-card p-5 rounded-xl shadow-lg border border-gray-700">
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-3">
                    <TwitterIcon size={20} className="text-blue-400" />
                    <div>
                        <p className="font-bold text-neutral-light">{tweet.author}</p>
                        <p className="text-sm text-neutral-medium">{tweet.authorHandle}</p>
                    </div>
                </div>
            </div>
            <p className="text-neutral-light mb-4 text-base">{tweet.content}</p>

            {!replyVisible && (
                <div className="flex justify-end space-x-3">
                    <button
                        onClick={handleGenerateReply}
                        disabled={isGenerating}
                        className="px-4 py-2 bg-brand-secondary hover:bg-purple-500 text-white font-semibold rounded-md transition disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                        {isGenerating ? 'Generating...' : 'Generate Instant Reply'}
                    </button>
                </div>
            )}
            
            {replyVisible && (
                <div className="mt-4 pt-4 border-t border-gray-700">
                    <textarea
                        value={reply}
                        onChange={(e) => setReply(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-neutral-light focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
                        rows={4}
                        disabled={isGenerating}
                    />
                    <div className="flex justify-end mt-2 space-x-2">
                         <button 
                            onClick={() => { setReplyVisible(false); setReply(''); }} 
                            className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white font-semibold rounded-md transition"
                         >
                            Cancel
                        </button>
                        <button
                            onClick={handleGenerateReply}
                            disabled={isGenerating}
                            className="px-4 py-2 bg-brand-secondary hover:bg-purple-500 text-white font-semibold rounded-md transition disabled:bg-gray-500 disabled:cursor-not-allowed"
                            title="Request another suggestion"
                        >
                            {isGenerating ? 'Regenerating...' : 'Regenerate'}
                        </button>
                        <button onClick={handlePostReply} className="px-4 py-2 bg-brand-primary hover:bg-indigo-500 text-white font-semibold rounded-md transition">
                            Post Reply
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

const StrategicPlanner: React.FC = () => {
    const [details, setDetails] = useState('');
    const [result, setResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = async () => {
        if (!details) {
            alert("Please provide details for the crisis.");
            return;
        }
        setIsLoading(true);
        setResult('');
        const res = await generateCrisisResponse('plan', details);
        setResult(res);
        setIsLoading(false);
    };

    return (
        <div className="bg-bg-card p-6 rounded-xl shadow-lg mb-8 border border-negative">
            <h3 className="text-xl font-bold text-white">Strategic Crisis Plan Generator</h3>
            <p className="text-neutral-medium mt-1 mb-4">For a broad issue, get a step-by-step action plan to mitigate a developing PR crisis.</p>
            <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Briefly describe the crisis situation (e.g., 'Negative reviews about the movie finale are trending', 'A cast member made a controversial statement')..."
                className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-neutral-light focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
                rows={4}
            />
            <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full mt-2 bg-negative hover:bg-red-500 text-white font-bold py-2 px-4 rounded-md focus:outline-none focus:shadow-outline transition duration-300 disabled:bg-gray-500 flex items-center justify-center"
            >
                {isLoading ? 'Generating Plan...' : 'Generate Detailed Plan'}
            </button>
            {isLoading && (
                 <div className="flex justify-center items-center h-24">
                    <svg className="animate-spin h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                </div>
            )}
            {result && !isLoading && (
                 <div className="mt-4 p-4 bg-gray-900 border border-gray-700 rounded-md whitespace-pre-wrap">
                    <p className="text-neutral-light">{result}</p>
                </div>
            )}
        </div>
    );
};

const CrisisManagement: React.FC = () => {
    const [tweets, setTweets] = useState<CrisisTweet[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadTweets = async () => {
            setLoading(true);
            const crisisTweets = await fetchCrisisTweets();
            setTweets(crisisTweets);
            setLoading(false);
        };
        loadTweets();
    }, []);

    return (
        <div className="p-8">
            <h2 className="text-3xl font-bold text-white mb-6">Crisis Management Center</h2>
            
            <StrategicPlanner />

            <div>
                <h3 className="text-2xl font-bold text-white mb-4">Trending Negative Mentions</h3>
                {loading ? (
                    <p className="text-neutral-medium">Loading trending mentions...</p>
                ) : (
                    <div className="space-y-4">
                        {tweets.map(tweet => (
                            <CrisisTweetCard key={tweet.id} tweet={tweet} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CrisisManagement;