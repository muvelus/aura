import React, { useState, useCallback } from 'react';
import { Mention, MentionSource, Sentiment } from '../types';
import { suggestReply } from '../services/geminiService';
import { TwitterIcon, ImdbIcon, RedditIcon, GoogleIcon, WebIcon, FireIcon } from './icons';

interface MentionCardProps {
  mention: Mention;
}

const SourceIcon: React.FC<{ source: MentionSource }> = ({ source }) => {
  const commonProps = { size: 20, className: 'text-neutral-medium group-hover:text-white transition-colors' };
  switch (source) {
    case MentionSource.TWITTER:
      return <TwitterIcon {...commonProps} />;
    case MentionSource.IMDB:
      return <ImdbIcon {...commonProps} />;
    case MentionSource.REDDIT:
      return <RedditIcon {...commonProps} />;
    case MentionSource.GOOGLE:
        return <GoogleIcon {...commonProps} />;
    default:
      return <WebIcon {...commonProps} />;
  }
};

const SentimentIndicator: React.FC<{ sentiment: Sentiment }> = ({ sentiment }) => {
  const baseClasses = 'w-3 h-3 rounded-full';
  const sentimentMap = {
    [Sentiment.POSITIVE]: { color: 'bg-positive', text: 'Positive' },
    [Sentiment.NEGATIVE]: { color: 'bg-negative', text: 'Negative' },
    [Sentiment.NEUTRAL]: { color: 'bg-neutral', text: 'Neutral' },
  };
  const { color, text } = sentimentMap[sentiment];
  return (
    <div className="flex items-center space-x-2">
      <div className={`${baseClasses} ${color}`}></div>
      <span className="text-sm text-neutral-light capitalize">{text}</span>
    </div>
  );
};


const MentionCard: React.FC<MentionCardProps> = ({ mention }) => {
  const [reply, setReply] = useState('');
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [showReply, setShowReply] = useState(false);

  const handleSuggestReply = useCallback(async () => {
    setIsSuggesting(true);
    setReply(''); // Clear previous reply
    const suggestion = await suggestReply(mention);
    setReply(suggestion);
    setIsSuggesting(false);
  }, [mention]);
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handlePostReply = () => {
    alert('Reply posted! (Simulation)');
    setShowReply(false);
    setReply('');
  }

  return (
    <div className="bg-bg-card rounded-xl shadow-lg p-5 border border-transparent hover:border-brand-primary transition-all duration-300 group">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center space-x-3">
          <SourceIcon source={mention.source} />
          <div>
            <p className="font-bold text-neutral-light">{mention.author}</p>
            <p className="text-sm text-neutral-medium">{mention.authorHandle}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
            {mention.isAnomaly && (
                <div className="flex items-center space-x-1 bg-negative/20 text-negative px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                    <FireIcon size={14} />
                    <span>Review Bomb</span>
                </div>
            )}
            <span className="text-xs text-neutral-medium">{formatDate(mention.date)}</span>
        </div>
      </div>

      <p className="text-neutral-light mb-4">{mention.content}</p>

      <div className="flex justify-between items-center mb-4">
        <SentimentIndicator sentiment={mention.sentiment} />
        {mention.score && (
          <div className="text-sm text-neutral-light">
            Score: <span className="font-bold">{mention.score}/10</span>
          </div>
        )}
      </div>

      <div>
        <button onClick={() => setShowReply(!showReply)} className="text-sm text-brand-primary hover:underline">
          {showReply ? 'Hide Reply' : 'Reply'}
        </button>
      </div>

      {showReply && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <textarea
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Draft your reply or use AI Suggest..."
            className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-neutral-light focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
            rows={4}
            disabled={isSuggesting}
          />
          <div className="flex justify-end mt-2 space-x-2">
            <button
                onClick={handleSuggestReply}
                disabled={isSuggesting}
                className="px-4 py-2 bg-brand-secondary hover:bg-purple-500 text-white font-semibold rounded-md transition disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
            >
                {isSuggesting ? 'Suggesting...' : 'AI Suggest'}
            </button>
            <button
                onClick={handleSuggestReply}
                disabled={isSuggesting}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white font-semibold rounded-md transition disabled:bg-gray-500 disabled:cursor-not-allowed"
                title="Request another suggestion"
            >
                Regenerate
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

export default MentionCard;
