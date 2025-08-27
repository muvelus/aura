
import { Mention, MentionSource, Sentiment, SentimentDataPoint, Project, EntityType, CrisisTweet } from '../types';

const generateMOCK_MENTIONS = (project?: Project): Mention[] => {
    const baseDate = new Date('2024-07-21T12:00:00Z');
    const projectName = project?.name || 'Coolie';
    const isCelebrity = project?.type === EntityType.CELEBRITY;

    if (projectName.toLowerCase().includes('war')) { // Simulate a competitor project
        return [
            { id: 'p2-1', source: MentionSource.TWITTER, author: 'ActionFan', authorHandle: '@actionmaniac', content: `Can't wait for "${projectName}"! Looks like a blockbuster.`, date: new Date(baseDate.getTime() - 1 * 60 * 60 * 1000).toISOString(), sentiment: Sentiment.POSITIVE, isAnomaly: false, url: '#' },
            { id: 'p2-2', source: MentionSource.REDDIT, author: 'BollywoodInsider', authorHandle: 'u/insider', content: `I have low expectations for "${projectName}". The script seems weak.`, date: new Date(baseDate.getTime() - 2 * 60 * 60 * 1000).toISOString(), sentiment: Sentiment.NEGATIVE, isAnomaly: false, url: '#' },
        ];
    }
    
    return [
      { id: '1', source: MentionSource.TWITTER, author: 'VijayKumar', authorHandle: '@vijaycinefan', content: `Just saw "${projectName}" and it was mind-blowing! Rajni sir's screen presence is electric. A must-see for action lovers!`, date: new Date(baseDate.getTime() - 1.5 * 60 * 60 * 1000).toISOString(), sentiment: Sentiment.POSITIVE, isAnomaly: false, url: '#' },
      { id: '2', source: MentionSource.IMDB, author: 'CriticSubramani', authorHandle: 'critic-subramani', content: `A disappointing venture. "${projectName}" fails to create a compelling story. The plot is predictable and the screenplay is a letdown. A solid 4/10.`, date: new Date(baseDate.getTime() - 2.25 * 60 * 60 * 1000).toISOString(), sentiment: Sentiment.NEGATIVE, score: 4, isAnomaly: false, url: '#' },
      { id: '3', source: MentionSource.REDDIT, author: 'r/kollywood moderator', authorHandle: 'u/KollywoodMod', content: `The official discussion thread for "${projectName}" is now live. Share your thoughts and please remember to use spoiler tags!`, date: new Date(baseDate.getTime() - 13 * 60 * 60 * 1000).toISOString(), sentiment: Sentiment.NEUTRAL, isAnomaly: false, url: '#' },
      { id: '4', source: MentionSource.ROTTEN_TOMATOES, author: 'User Review', authorHandle: 'user98765', content: `Absolute garbage. This movie is a blatant cash grab. 1/10. I am so mad I wasted my money on this. The director should be ashamed.`, date: new Date(baseDate.getTime() - 14 * 60 * 60 * 1000).toISOString(), sentiment: Sentiment.NEGATIVE, score: 1, isAnomaly: true, url: '#' },
      isCelebrity 
        ? { id: '5', source: MentionSource.INSTAGRAM, author: 'Filmfare', authorHandle: '@filmfare', content: `Love ${projectName}'s latest airport look! So effortlessly cool. A true superstar.`, date: new Date(baseDate.getTime() - 18 * 60 * 60 * 1000).toISOString(), sentiment: Sentiment.POSITIVE, isAnomaly: false, url: '#' }
        : { id: '5', source: MentionSource.INSTAGRAM, author: 'chennai_trends', authorHandle: '@chennai_trends', content: `At the FDFS of #${projectName.replace(/\s/g, '')}! Thalaivar Verithanam!`, date: new Date(baseDate.getTime() - 18 * 60 * 60 * 1000).toISOString(), sentiment: Sentiment.POSITIVE, isAnomaly: false, url: '#' },
      { id: '6', source: MentionSource.GOOGLE, author: 'Suresh Kumar', authorHandle: 'suresh-kumar', content: 'The audio launch event at Nehru Stadium was well organized. Shruti Haasan was gracious and the cast was amazing. Great experience.', date: new Date(baseDate.getTime() - 46 * 60 * 60 * 1000).toISOString(), sentiment: Sentiment.POSITIVE, isAnomaly: false, url: '#' },
      { id: '7', source: MentionSource.METACRITIC, author: 'Critic Score', authorHandle: 'metacritic', content: `With mixed to average reviews, "${projectName}" currently holds a score of 55 based on 42 critic reviews.`, date: new Date(baseDate.getTime() - 1 * 60 * 60 * 1000).toISOString(), sentiment: Sentiment.NEUTRAL, score: 55, isAnomaly: false, url: '#' },
    ];
};

const generateSentimentHistory = (projectName: string, isCompetitor = false): SentimentDataPoint[] => {
    const baseFactor = projectName.toLowerCase().includes('war') ? 1.2 : 1;
    const competitorFactor = isCompetitor ? (Math.random() * 0.4 + 0.8) : 1; // +/- 20% variance for competitors
    const factor = baseFactor * competitorFactor;
    return [
        { date: 'Jul 15', positive: 40 * factor, negative: 10 * factor, neutral: 20 * factor },
        { date: 'Jul 16', positive: 45 * factor, negative: 12 * factor, neutral: 25 * factor },
        { date: 'Jul 17', positive: 50 * factor, negative: 8 * factor, neutral: 22 * factor },
        { date: 'Jul 18', positive: 60 * factor, negative: 15 * factor, neutral: 30 * factor },
        { date: 'Jul 19', positive: 80 * factor, negative: 20 * factor, neutral: 35 * factor },
        { date: 'Jul 20', positive: 120 * factor, negative: 85 * factor, neutral: 40 * factor },
        { date: 'Jul 21', positive: 90 * factor, negative: 60 * factor, neutral: 50 * factor },
    ].map(d => ({...d, positive: Math.round(d.positive), negative: Math.round(d.negative), neutral: Math.round(d.neutral)}));
};


export const fetchMentions = (project?: Project): Promise<Mention[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(generateMOCK_MENTIONS(project));
    }, 500);
  });
};

export const fetchSentimentData = (project?: Project): Promise<{ main: SentimentDataPoint[]; competitors: { name: string; data: SentimentDataPoint[] }[] }> => {
  return new Promise(resolve => {
    setTimeout(() => {
        const main = generateSentimentHistory(project?.name || 'Default');
        const competitors = project?.competitorNames.map(name => ({
            name,
            data: generateSentimentHistory(name, true)
        })) || [];
        resolve({ main, competitors });
    }, 500);
  });
};

export const fetchCrisisTweets = (): Promise<CrisisTweet[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([
                { id: 'ct1', author: 'AngryRavi', authorHandle: '@ravi_angry', content: 'The climax of #Coolie was a complete joke. It ruined the entire movie for me. What were the writers thinking?! So lazy.', url: '#' },
                { id: 'ct2', author: 'DisappointedPriya', authorHandle: '@priyaletdown', content: 'Paid extra for the 3D version of #Coolie and the effects were blurry and gave me a headache. A total rip-off.', url: '#' },
                { id: 'ct3', author: 'CriticGanesh', authorHandle: '@theganeshcritic', content: 'Just saw an interview where the director dismissed fan theories. Comes across as incredibly arrogant and out of touch with the audience.', url: '#' }
            ]);
        }, 300);
    });
};