import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HomeIcon, FolderIcon, ImageIcon, VideoIcon, MicIcon, SettingsIcon, LogoutIcon, LogoIcon, UsersIcon } from './Icons';
import { useFeatureFlag } from '../hooks/useFeatureFlag';

const NavLink: React.FC<{ to: string; icon: React.ReactNode; text: string; disabled?: boolean; }> = ({ to, icon, text, disabled }) => {
    const location = useLocation();
    const isActive = location.pathname === to && !disabled;
    
    const commonClasses = 'flex items-center px-4 py-3 rounded-lg transition-colors duration-200';
    
    if (disabled) {
        return (
            <div className={`${commonClasses} text-slate-500 cursor-not-allowed relative`}>
                {icon}
                <span className="ml-3">{text}</span>
                <span className="absolute right-2 top-1/2 -translate-y-1/2 bg-yellow-500 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-full">PRO</span>
            </div>
        );
    }
    
    return (
        <Link 
            to={to} 
            className={`${commonClasses} text-slate-300 hover:bg-dark-card hover:text-white ${isActive ? 'bg-dark-card text-white' : ''}`}
        >
            {icon}
            <span className="ml-3">{text}</span>
        </Link>
    );
};


const Sidebar = () => {
    const canCreateProject = useFeatureFlag('canCreateProject');
    const hasTeamCollaboration = useFeatureFlag('hasTeamCollaboration');

    return (
        <aside className="w-64 bg-dark-card p-6 flex-col hidden lg:flex border-r border-dark-border">
            <div className="flex items-center mb-10">
                <LogoIcon className="w-8 h-8 text-brand-secondary" />
                <h1 className="text-2xl font-bold ml-3">Sorat</h1>
            </div>
            <nav className="flex-1 space-y-2">
                <NavLink to="/" icon={<HomeIcon className="w-6 h-6" />} text="Dashboard" />
                <NavLink to="/projects" icon={<FolderIcon className="w-6 h-6" />} text="Projects" disabled={!canCreateProject} />
                <NavLink to="/team" icon={<UsersIcon className="w-6 h-6" />} text="Team" disabled={!hasTeamCollaboration} />
                <NavLink to="/templates/video" icon={<VideoIcon className="w-6 h-6" />} text="Video Templates" />
                <NavLink to="/templates/photo" icon={<ImageIcon className="w-6 h-6" />} text="Photo Presets" />
                <NavLink to="/speech" icon={<MicIcon className="w-6 h-6" />} text="Speech Tools" />
            </nav>
            <div className="mt-auto">
                <div className="mb-4">
                  <NavLink to="/settings" icon={<SettingsIcon className="w-6 h-6" />} text="Settings" />
                </div>
                <div className="border-t border-dark-border pt-4">
                    <Link to="/login" className="flex items-center px-4 py-3 text-slate-300 hover:bg-dark-card hover:text-white rounded-lg transition-colors duration-200">
                        <LogoutIcon className="w-6 h-6" />
                        <span className="ml-3">Logout</span>
                    </Link>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
