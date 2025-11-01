import React, { useState } from 'react';
import Layout from '../components/Layout';
import { VideoIcon, ImageIcon, MicIcon, SpinnerIcon, UsersIcon } from '../components/Icons';
import { useAuth } from '../contexts/AuthContext';
import { useFeatureFlag } from '../hooks/useFeatureFlag';

const FeatureCard: React.FC<{ title: string; description: string; icon: React.ReactNode; isLocked?: boolean; }> = ({ title, description, icon, isLocked }) => (
    <div className={`bg-dark-card rounded-xl p-6 flex flex-col items-start transition-all duration-300 relative overflow-hidden ${isLocked ? 'opacity-60' : 'hover:bg-slate-700/50 hover:ring-2 ring-brand-secondary cursor-pointer'}`}>
        {isLocked && (
            <div className="absolute top-2 right-2 bg-yellow-500 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">PRO</div>
        )}
        <div className="bg-slate-700 p-3 rounded-lg mb-4">
            {icon}
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-sm text-slate-400">{description}</p>
    </div>
);

const ProjectRow: React.FC<{ name: string; type: 'Video' | 'Photo' | 'Speech'; status: 'Rendering' | 'Completed' | 'Failed'; updated: string; }> = ({ name, type, status, updated }) => {
    const statusColor = {
        Rendering: 'text-yellow-400 bg-yellow-900/50',
        Completed: 'text-green-400 bg-green-900/50',
        Failed: 'text-red-400 bg-red-900/50',
    }[status];

    return (
        <tr className="border-b border-dark-border hover:bg-dark-card">
            <td className="p-4 font-medium text-white">{name}</td>
            <td className="p-4 text-slate-400">{type}</td>
            <td className="p-4 text-slate-400">{updated}</td>
            <td className="p-4">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColor}`}>{status}</span>
            </td>
        </tr>
    );
};


const DashboardPage = () => {
    const { planDetails } = useAuth();
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const canCreateProject = useFeatureFlag('canCreateProject');
    const hasTeamCollaboration = useFeatureFlag('hasTeamCollaboration');

    const handleGenerateVideo = async () => {
        if (!prompt.trim() || !canCreateProject) return;

        setIsLoading(true);
        console.log('Generating video with prompt:', prompt);
        // Placeholder for API call
        await new Promise(resolve => setTimeout(resolve, 3000));
        setIsLoading(false);
        // In a real app, you would handle the response here
    };

    return (
        <Layout title="Dashboard">
            <div className="space-y-8">
                <div>
                    <h2 className="text-3xl font-bold text-white">Welcome back, Alex!</h2>
                    <p className="text-slate-400 mt-1">
                        You are on the <span className="font-semibold text-brand-secondary">{planDetails.name}</span> plan. Ready to create something amazing?
                    </p>
                </div>

                <div className="bg-dark-card border border-dark-border rounded-xl p-6">
                    <div className="flex items-center mb-4">
                        <VideoIcon className="w-6 h-6 text-brand-secondary mr-3" />
                        <h3 className="text-xl font-bold text-white">Generate a Video</h3>
                    </div>
                    <div className="relative">
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            rows={3}
                            className="w-full bg-slate-800 border border-dark-border rounded-lg p-4 focus:ring-2 focus:ring-brand-secondary focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            placeholder="e.g., A cinematic shot of a futuristic city at sunset..."
                            disabled={!canCreateProject || isLoading}
                        />
                         {!canCreateProject && (
                            <div className="absolute inset-0 bg-dark-card/80 flex items-center justify-center rounded-lg">
                                <p className="text-slate-400">
                                    Upgrade to <span className="font-semibold text-brand-secondary">Pro</span> to generate videos.
                                </p>
                            </div>
                        )}
                    </div>
                    <div className="mt-4 flex justify-end">
                        <button
                            onClick={handleGenerateVideo}
                            disabled={!canCreateProject || isLoading || !prompt.trim()}
                            className="flex items-center justify-center font-bold py-2 px-6 rounded-lg transition-colors duration-300 text-white bg-brand-primary hover:bg-blue-800 disabled:bg-slate-600 disabled:text-slate-400 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <>
                                    <SpinnerIcon className="w-5 h-5 mr-2" />
                                    Generating...
                                </>
                            ) : (
                                'Generate Video'
                            )}
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <FeatureCard
                        title="Generate Video & Projects"
                        description="Turn your ideas into stunning videos and manage all your creative work."
                        icon={<VideoIcon className="w-8 h-8 text-brand-secondary" />}
                        isLocked={!canCreateProject}
                    />
                    <FeatureCard
                        title="Team Collaboration"
                        description="Invite team members to collaborate on projects and share assets."
                        icon={<UsersIcon className="w-8 h-8 text-teal-400" />}
                        isLocked={!hasTeamCollaboration}
                    />
                    <FeatureCard
                        title="Enhance Photo & Speech"
                        description="Apply AI filters, generate voiceovers, and transcribe audio."
                        icon={<ImageIcon className="w-8 h-8 text-indigo-400" />}
                    />
                </div>

                <div>
                    <h3 className="text-2xl font-bold text-white mb-4">Recent Projects</h3>
                    <div className="bg-dark-card rounded-lg overflow-hidden border border-dark-border">
                        {!canCreateProject ? (
                             <div className="p-8 text-center text-slate-400">
                                You have no projects. Upgrade to the{' '}
                                <span className="font-semibold text-brand-secondary">Pro plan</span>
                                {' '}to create and manage projects.
                            </div>
                        ) : (
                            <table className="w-full text-left">
                                <thead className="bg-slate-800 text-xs text-slate-400 uppercase">
                                    <tr>
                                        <th className="p-4">Name</th>
                                        <th className="p-4">Type</th>
                                        <th className="p-4">Last Updated</th>
                                        <th className="p-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <ProjectRow name="Promo Spark Launch" type="Video" status="Rendering" updated="5 mins ago" />
                                    <ProjectRow name="Studio Product Shots" type="Photo" status="Completed" updated="2 hours ago" />
                                    <ProjectRow name="Explainer Motion VO" type="Speech" status="Completed" updated="1 day ago" />
                                    <ProjectRow name="Urban Noir Campaign" type="Photo" status="Failed" updated="3 days ago" />
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default DashboardPage;