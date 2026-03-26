import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { startOfDay, subDays } from 'date-fns';

export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const today = startOfDay(new Date()).toISOString();
      const yesterday = startOfDay(subDays(new Date(), 1)).toISOString();

      const [
        { data: todayCalls },
        { data: yesterdayCalls },
        { data: interestedToday },
        { data: allTodayCompleted },
      ] = await Promise.all([
        supabase.from('calls').select('id', { count: 'exact' }).gte('created_at', today),
        supabase.from('calls').select('id', { count: 'exact' }).gte('created_at', yesterday).lt('created_at', today),
        supabase.from('calls').select('id', { count: 'exact' }).gte('created_at', today).eq('outcome', 'interested'),
        supabase.from('calls').select('duration_seconds, cost_cents').gte('created_at', today).eq('status', 'completed'),
      ]);

      const totalToday = todayCalls?.length || 0;
      const totalYesterday = yesterdayCalls?.length || 0;
      const interestedCount = interestedToday?.length || 0;
      const completedCalls = allTodayCompleted || [];

      const totalDuration = completedCalls.reduce((sum, c) => sum + (c.duration_seconds || 0), 0);
      const avgDuration = completedCalls.length > 0 ? Math.round(totalDuration / completedCalls.length) : 0;
      const totalCost = completedCalls.reduce((sum, c) => sum + (c.cost_cents || 0), 0);
      const conversionRate = totalToday > 0 ? ((interestedCount / totalToday) * 100).toFixed(1) : '0.0';

      return {
        totalToday,
        totalYesterday,
        interestedCount,
        conversionRate,
        avgDuration,
        totalCost,
        completedCount: completedCalls.length,
      };
    },
    refetchInterval: 30000,
  });
}

export function useCallVolumeChart() {
  return useQuery({
    queryKey: ['call-volume-chart'],
    queryFn: async () => {
      const thirtyDaysAgo = subDays(new Date(), 30).toISOString();
      const { data, error } = await supabase
        .from('calls')
        .select('created_at, outcome')
        .gte('created_at', thirtyDaysAgo)
        .order('created_at', { ascending: true });

      if (error) throw error;

      const byDay = {};
      (data || []).forEach((call) => {
        const day = call.created_at.split('T')[0];
        if (!byDay[day]) byDay[day] = { date: day, total: 0, interested: 0 };
        byDay[day].total++;
        if (call.outcome === 'interested') byDay[day].interested++;
      });

      return Object.values(byDay).sort((a, b) => a.date.localeCompare(b.date));
    },
    refetchInterval: 30000,
  });
}

export function useOutcomeBreakdown() {
  return useQuery({
    queryKey: ['outcome-breakdown'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('calls')
        .select('outcome')
        .not('outcome', 'is', null);

      if (error) throw error;

      const counts = {};
      (data || []).forEach((call) => {
        counts[call.outcome] = (counts[call.outcome] || 0) + 1;
      });

      const colorMap = {
        interested: '#34d399',
        not_interested: '#8888a8',
        callback_requested: '#4f7cff',
        dnc_requested: '#f87171',
        voicemail_left: '#fb923c',
        no_answer: '#fbbf24',
        wrong_number: '#5a5a7a',
      };

      const labelMap = {
        interested: 'Interested',
        not_interested: 'Not Interested',
        callback_requested: 'Callback',
        dnc_requested: 'DNC',
        voicemail_left: 'Voicemail',
        no_answer: 'No Answer',
        wrong_number: 'Wrong Number',
      };

      return Object.entries(counts).map(([outcome, count]) => ({
        name: labelMap[outcome] || outcome,
        value: count,
        fill: colorMap[outcome] || '#5a5a7a',
      }));
    },
    refetchInterval: 30000,
  });
}
