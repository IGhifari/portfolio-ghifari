import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  fetchGithubData,
  clearGithubCache,
  calculateContributionStats,
} from '../../../services/githubService';
import { initialContributionsData } from '../../../data/githubContributions';
import { groupWeeks, computeMonthHeaders } from './githubActivityHelpers';

export const useGithubActivity = (language) => {
  const [profile, setProfile] = useState(null);
  const [contributions, setContributions] = useState(initialContributionsData);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [fromCache, setFromCache] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    setAvatarFailed(false);
  }, [profile?.avatarUrl]);

  const loadData = useCallback(async (force = false) => {
    if (force) {
      setRefreshing(true);
      clearGithubCache();
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const result = await fetchGithubData({ force });
      setProfile(result.data.profile);
      if (result.data.contributions?.days?.length > 0) {
        setContributions(result.data.contributions);
      }
      setFromCache(result.fromCache);
    } catch (err) {
      setError({
        code: err.code || 'UNKNOWN',
        message: err.message,
        remaining: err.remaining,
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData(false);
  }, [loadData]);

  const handleRetry = () => {
    loadData(true);
  };

  // Group days into columns of 7 days (Sunday to Saturday)
  const weeks = useMemo(() => {
    return groupWeeks(contributions.days || []);
  }, [contributions.days]);

  // Compute month position headers
  const monthHeaders = useMemo(() => {
    return computeMonthHeaders(weeks, language);
  }, [weeks, language]);

  // Derived contribution activity & streak metrics
  const stats = useMemo(() => {
    return calculateContributionStats(contributions?.days);
  }, [contributions?.days]);

  return {
    profile,
    contributions,
    loading,
    refreshing,
    error,
    fromCache,
    avatarFailed,
    setAvatarFailed,
    loadData,
    handleRetry,
    weeks,
    monthHeaders,
    stats,
  };
};
