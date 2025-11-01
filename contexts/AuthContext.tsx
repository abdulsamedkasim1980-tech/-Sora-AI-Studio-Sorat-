import React, { createContext, useState, useEffect, useContext, useMemo } from 'react';
import { Tier, getPlanDetails, SubscriptionPlan } from '../config/subscriptions';

interface AuthContextType {
    tier: Tier;
    setTier: (tier: Tier) => void;
    planDetails: SubscriptionPlan;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [tier, setTierState] = useState<Tier>(() => {
        try {
            const storedTier = localStorage.getItem('userTier');
            return storedTier ? (storedTier as Tier) : Tier.FREE;
        } catch (error) {
            console.error('Could not read from localStorage', error);
            return Tier.FREE;
        }
    });

    const setTier = (newTier: Tier) => {
        try {
            localStorage.setItem('userTier', newTier);
            setTierState(newTier);
        } catch (error) {
            console.error('Could not write to localStorage', error);
        }
    };

    const planDetails = useMemo(() => getPlanDetails(tier), [tier]);

    const value = { tier, setTier, planDetails };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};