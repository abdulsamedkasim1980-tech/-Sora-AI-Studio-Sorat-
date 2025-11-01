import React from 'react';
import { ChevronDownIcon } from './Icons';
import { useAuth } from '../contexts/AuthContext';
import { useFeatureFlag } from '../hooks/useFeatureFlag';

interface HeaderProps {
    title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
    const { planDetails } = useAuth();
    const canCreate = useFeatureFlag('canCreateProject');

    return (
        <header className="bg-dark-card/50 backdrop-blur-sm sticky top-0 z-10 p-4 sm:p-6 border-b border-dark-border">
            <div className="flex items-center justify-between">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-100">{title}</h1>
                <div className="flex items-center space-x-4">
                    <button 
                        className={`font-bold py-2 px-4 rounded-lg transition-colors duration-300 text-sm ${
                            canCreate 
                                ? 'bg-brand-secondary hover:bg-blue-500 text-white' 
                                : 'bg-slate-600 text-slate-400 cursor-not-allowed'
                        }`}
                        disabled={!canCreate}
                        title={!canCreate ? "Upgrade to Pro to create projects" : "Create a new project"}
                    >
                        {canCreate ? "Create New" : "Upgrade to Create"}
                    </button>
                    <div className="relative">
                        <button className="flex items-center space-x-2">
                            <img 
                                src="https://picsum.photos/seed/user/40/40" 
                                alt="User Avatar" 
                                className="w-10 h-10 rounded-full"
                            />
                            <div className="hidden sm:flex flex-col items-start">
                                <span className="text-slate-300 text-sm">Alex Doe</span>
                                <span className="text-xs text-brand-secondary font-semibold">{planDetails.name} Plan</span>
                            </div>
                            <ChevronDownIcon className="w-5 h-5 text-slate-400" />
                        </button>
                        {/* Dropdown menu can be added here */}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
