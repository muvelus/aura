
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { BellIcon, LogoutIcon, DashboardIcon, AnalyticsIcon, CrisisIcon } from './icons';
import Dashboard from './Dashboard';
import AIAnalytics from './AIAnalytics';
import CrisisManagement from './CrisisManagement';
import { Project, EntityType, Mention, SentimentDataPoint } from '../types';
import { fetchMentions, fetchSentimentData } from '../services/mockApi';

type Page = 'dashboard' | 'analytics' | 'crisis';

const initialProjectState: Project = {
    type: EntityType.MOVIE,
    name: 'Coolie',
    actors: 'Rajni, Nagarjuna, Aamir Khan, Upendra, Shruti Haasan',
    director: 'Lokesh Kanagaraj',
    tags: 'action, thriller, gangster',
    competitorNames: ['War 2', 'Kingdom'],
};


const Sidebar: React.FC<{ activePage: Page, setActivePage: (page: Page) => void, project: Project }> = ({ activePage, setActivePage, project }) => {
    const navItems = [
        { id: 'dashboard', icon: DashboardIcon, label: 'Dashboard' },
        { id: 'analytics', icon: AnalyticsIcon, label: 'AI Analytics' },
        { id: 'crisis', icon: CrisisIcon, label: 'Crisis Management' },
    ];
    return (
        <aside className="w-64 bg-bg-card flex-shrink-0 p-4 flex flex-col">
            <h1 className="text-2xl font-bold text-white mb-10 px-2">Aura</h1>
            <nav className="flex flex-col space-y-2">
                {navItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => setActivePage(item.id as Page)}
                        className={`flex items-center space-x-3 p-3 rounded-lg text-lg transition-colors ${activePage === item.id ? 'bg-brand-primary text-white' : 'text-neutral-medium hover:bg-gray-700 hover:text-white'}`}
                    >
                        <item.icon size={22} />
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>
            <div className="mt-auto">
                 <div className="flex items-center space-x-3 p-3">
                    <img src="https://i.pravatar.cc/40?u=user" alt="User Avatar" className="w-10 h-10 rounded-full" />
                    <div>
                        <p className="text-white font-semibold">{project.type === EntityType.CELEBRITY ? project.name : "Film Crew"}</p>
                        <p className="text-xs text-neutral-medium">{project.type} Account</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

const Header: React.FC<{ project: Project, setProject: (p: Project) => void, onUpdate: () => void, onLogout: () => void }> = ({ project, setProject, onUpdate, onLogout }) => {
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        
        if(name === 'type') {
            const newType = value as EntityType;
            if (newType === EntityType.CELEBRITY) {
                setProject({
                    type: EntityType.CELEBRITY,
                    name: 'Dhanush',
                    actors: '',
                    director: '',
                    tags: 'actor, director, singer, philanthropist',
                    competitorNames: ['Simbu', 'Vijay Sethupathi'],
                });
            } else { // Movie
                setProject(initialProjectState); // Reset to default movie
            }
        } else {
            setProject({ ...project, [name]: value });
        }
    };

    const handleCompetitorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const names = e.target.value.split(',').map(name => name.trim()).filter(Boolean);
        setProject({ ...project, competitorNames: names });
    };

    return (
        <header className="bg-bg-card p-4 flex-col border-b border-gray-700">
           <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-white">Project Monitor</h2>
                <div className="flex items-center space-x-6">
                    <div className="relative">
                        <BellIcon className="text-neutral-medium hover:text-white transition cursor-pointer" />
                        <span className="absolute -top-1 -right-1 flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span></span>
                    </div>
                    <button onClick={onLogout} className="text-neutral-medium hover:text-white transition" title="Logout"><LogoutIcon /></button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
                <div className="lg:col-span-1">
                    <label className="text-xs text-neutral-medium block mb-1">Entity Type</label>
                    <select name="type" value={project.type} onChange={handleInputChange} className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-neutral-light focus:ring-2 focus:ring-brand-primary">
                        <option value={EntityType.MOVIE}>Movie</option>
                        <option value={EntityType.CELEBRITY}>Celebrity</option>
                    </select>
                </div>
                <div className="lg:col-span-1">
                    <label className="text-xs text-neutral-medium block mb-1">{project.type} Name</label>
                    <input type="text" name="name" value={project.name} onChange={handleInputChange} className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-neutral-light focus:ring-2 focus:ring-brand-primary" />
                </div>
                {project.type === EntityType.MOVIE && (
                  <>
                    <div className="lg:col-span-1">
                        <label className="text-xs text-neutral-medium block mb-1">Actors</label>
                        <input type="text" name="actors" value={project.actors} onChange={handleInputChange} className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-neutral-light focus:ring-2 focus:ring-brand-primary" />
                    </div>
                    <div className="lg:col-span-1">
                        <label className="text-xs text-neutral-medium block mb-1">Director</label>
                        <input type="text" name="director" value={project.director} onChange={handleInputChange} className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-neutral-light focus:ring-2 focus:ring-brand-primary" />
                    </div>
                  </>
                )}
                 <div className={project.type === EntityType.MOVIE ? 'lg:col-span-1' : 'lg:col-span-4'}>
                    <label className="text-xs text-neutral-medium block mb-1">Competitors (comma-separated)</label>
                    <input type="text" name="competitorNames" value={project.competitorNames.join(', ')} onChange={handleCompetitorChange} className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-neutral-light focus:ring-2 focus:ring-brand-primary" />
                </div>
                <button onClick={onUpdate} className="bg-brand-primary hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-md h-11">Update</button>
            </div>
        </header>
    );
};

// Helper to merge sentiment data for combined charting
const mergeSentimentData = (main: SentimentDataPoint[], competitors: { name: string; data: SentimentDataPoint[] }[]) => {
    const allDates = new Set([...main.map(d => d.date), ...competitors.flatMap(c => c.data.map(d => d.date))]);
    const merged: any[] = [];
    const seriesKeys = {
        main: { positive: 'main_positive', negative: 'main_negative', neutral: 'main_neutral' },
        competitors: competitors.map(c => ({
            name: c.name,
            positive: `${c.name.replace(/\s+/g, '_')}_positive`,
            negative: `${c.name.replace(/\s+/g, '_')}_negative`,
            neutral: `${c.name.replace(/\s+/g, '_')}_neutral`,
        }))
    };

    allDates.forEach(date => {
        const dataPoint: any = { date };
        
        const mainDataPoint = main.find(d => d.date === date);
        dataPoint[seriesKeys.main.positive] = mainDataPoint?.positive || 0;
        dataPoint[seriesKeys.main.negative] = mainDataPoint?.negative || 0;
        dataPoint[seriesKeys.main.neutral] = mainDataPoint?.neutral || 0;

        competitors.forEach((comp, index) => {
            const compDataPoint = comp.data.find(d => d.date === date);
            dataPoint[seriesKeys.competitors[index].positive] = compDataPoint?.positive || 0;
            dataPoint[seriesKeys.competitors[index].negative] = compDataPoint?.negative || 0;
            dataPoint[seriesKeys.competitors[index].neutral] = compDataPoint?.neutral || 0;
        });
        merged.push(dataPoint);
    });
    
    // Sort by a parsable date if possible, otherwise by string
    merged.sort((a,b) => (new Date('2024 ' + a.date) as any) - (new Date('2024 ' + b.date) as any));
    
    return { mergedData: merged, seriesKeys };
};

const Layout: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
    const [activePage, setActivePage] = useState<Page>('dashboard');
    const [project, setProject] = useState<Project>(initialProjectState);
    
    const [mentions, setMentions] = useState<Mention[]>([]);
    const [sentimentData, setSentimentData] = useState<{ main: SentimentDataPoint[]; competitors: { name: string; data: SentimentDataPoint[] }[] }>({ main: [], competitors: [] });
    const [loading, setLoading] = useState(true);

    const loadData = useCallback(async () => {
        setLoading(true);
        try {
            const [mentionsData, sentimentHistoryData] = await Promise.all([
                fetchMentions(project),
                fetchSentimentData(project),
            ]);
            setMentions(mentionsData);
            setSentimentData(sentimentHistoryData);
        } catch (error) {
            console.error("Failed to load dashboard data", error);
        } finally {
            setLoading(false);
        }
    }, [project]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const { mergedData, seriesKeys } = useMemo(
        () => mergeSentimentData(sentimentData.main, sentimentData.competitors),
        [sentimentData]
    );

    const renderContent = () => {
        switch (activePage) {
            case 'dashboard':
                return <Dashboard project={project} mentions={mentions} mergedSentimentData={mergedData} sentimentSeriesKeys={seriesKeys} loading={loading} />;
            case 'analytics':
                return <AIAnalytics project={project} />;
            case 'crisis':
                return <CrisisManagement />;
            default:
                return <Dashboard project={project} mentions={mentions} mergedSentimentData={mergedData} sentimentSeriesKeys={seriesKeys} loading={loading} />;
        }
    };

    return (
        <div className="flex h-screen">
            <Sidebar activePage={activePage} setActivePage={setActivePage} project={project} />
            <main className="flex-1 flex flex-col overflow-y-auto">
                <Header project={project} setProject={setProject} onUpdate={loadData} onLogout={onLogout}/>
                <div className="flex-1 overflow-y-auto">
                   {renderContent()}
                </div>
            </main>
        </div>
    );
};

export default Layout;