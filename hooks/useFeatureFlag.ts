import { useAuth } from '../contexts/AuthContext';
import { SubscriptionPlan } from '../config/subscriptions';

// Defines the type for feature flag keys based on the limits object structure.
type FeatureFlag = keyof SubscriptionPlan['limits'];

/**
 * A custom hook to check if a feature is enabled for the current user's subscription plan.
 * @param flag The name of the feature flag to check.
 * @returns `true` if the feature is enabled, `false` otherwise.
 */
export const useFeatureFlag = (flag: FeatureFlag): boolean => {
    const { planDetails } = useAuth();
    // Safely access the flag from the plan's limits.
    return planDetails.limits[flag];
};
