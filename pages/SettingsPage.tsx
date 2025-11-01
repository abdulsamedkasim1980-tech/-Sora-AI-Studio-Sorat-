import React from 'react';
import Layout from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { subscriptionPlans } from '../config/subscriptions';
import { useFeatureFlag } from '../hooks/useFeatureFlag';

const CheckIcon = () => (
    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

const SettingsPage = () => {
    const { tier, setTier } = useAuth();
    const hasApiAccess = useFeatureFlag('hasApiAccess');

    return (
        <Layout title="Settings & Billing">
            <div className="space-y-8">
                <div>
                    <h2 className="text-3xl font-bold text-white">Manage Your Subscription</h2>
                    <p className="text-slate-400 mt-1">Choose the plan that's right for you.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {subscriptionPlans.map((plan) => (
                        <div key={plan.tier} className={`bg-dark-card rounded-xl p-8 border-2 transition-all duration-300 ${tier === plan.tier ? 'border-brand-secondary' : 'border-dark-border hover:border-slate-600'}`}>
                            <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                            <p className="text-slate-400 mt-2">{plan.name === 'Free' ? 'For individuals getting started' : plan.name === 'Pro' ? 'For professionals and small teams' : 'For large organizations'}</p>
                            
                            <div className="mt-6">
                                <span className="text-4xl font-bold text-white">{plan.price}</span>
                                <span className="text-slate-400 ml-2">{plan.priceDescription}</span>
                            </div>

                            <ul className="mt-8 space-y-4 text-slate-300">
                                {plan.features.map((feature, index) => (
                                    <li key={index} className="flex items-start">
                                        <CheckIcon />
                                        <span className="ml-3">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => setTier(plan.tier)}
                                disabled={tier === plan.tier}
                                className={`w-full mt-8 py-3 px-4 rounded-lg font-semibold text-sm transition-colors duration-300 ${
                                    tier === plan.tier 
                                        ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                                        : 'bg-brand-primary text-white hover:bg-blue-800'
                                }`}
                            >
                                {tier === plan.tier ? 'Current Plan' : 'Choose Plan'}
                            </button>
                        </div>
                    ))}
                </div>

                <div>
                    <h3 className="text-2xl font-bold text-white">Developer API</h3>
                     <div className="mt-4 bg-dark-card border border-dark-border rounded-lg p-6">
                        {hasApiAccess ? (
                             <div>
                                <h4 className="font-semibold text-white">Your API Keys</h4>
                                <p className="text-slate-400 mt-2 text-sm">Use these keys to integrate Sorat with your own applications. Do not share them publicly.</p>
                                <div className="mt-4 bg-slate-800 p-4 rounded-md font-mono text-sm text-slate-300">
                                    sorat_sk_..._aBCdEfgHijklMnoP
                                </div>
                                <button className="mt-4 bg-brand-secondary hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg text-sm transition-colors">
                                    Generate New Key
                                </button>
                             </div>
                        ) : (
                            <div>
                                <h4 className="font-semibold text-white">Unlock API Access</h4>
                                <p className="text-slate-400 mt-2 text-sm">
                                    Programmatically generate videos, enhance photos, and more. Upgrade to our{' '}
                                    <span className="font-semibold text-brand-secondary">Enterprise plan</span> to get access to the Sorat API.
                                </p>
                                 <button
                                    onClick={() => setTier('ENTERPRISE')}
                                    className="mt-4 bg-brand-secondary hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg text-sm transition-colors"
                                >
                                    Learn More
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default SettingsPage;
