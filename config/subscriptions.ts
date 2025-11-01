export enum Tier {
    FREE = 'FREE',
    PRO = 'PRO',
    ENTERPRISE = 'ENTERPRISE',
}

export interface SubscriptionPlan {
    name: string;
    tier: Tier;
    price: string;
    priceDescription: string;
    features: string[];
    limits: {
        canCreateProject: boolean;
        hasTeamCollaboration: boolean;
        hasApiAccess: boolean;
    };
}

export const subscriptionPlans: SubscriptionPlan[] = [
    {
        name: 'Free',
        tier: Tier.FREE,
        price: '$0',
        priceDescription: 'per month',
        features: [
            '1 user',
            'Limited photo enhancements',
            'Basic speech tools',
            'Watermarked video exports',
        ],
        limits: {
            canCreateProject: false,
            hasTeamCollaboration: false,
            hasApiAccess: false,
        },
    },
    {
        name: 'Pro',
        tier: Tier.PRO,
        price: '$29',
        priceDescription: 'per month',
        features: [
            'All free features, plus:',
            'Unlimited video & photo projects',
            'Team collaboration (up to 5 users)',
            'No watermarks',
            'Priority support',
        ],
        limits: {
            canCreateProject: true,
            hasTeamCollaboration: true,
            hasApiAccess: false,
        },
    },
    {
        name: 'Enterprise',
        tier: Tier.ENTERPRISE,
        price: 'Custom',
        priceDescription: 'Contact us',
        features: [
            'All pro features, plus:',
            'Unlimited users',
            'Dedicated account manager',
            'API access',
            'Custom branding',
        ],
        limits: {
            canCreateProject: true,
            hasTeamCollaboration: true,
            hasApiAccess: true,
        },
    },
];

export const getPlanDetails = (tier: Tier) => {
    return subscriptionPlans.find(plan => plan.tier === tier) || subscriptionPlans[0];
};