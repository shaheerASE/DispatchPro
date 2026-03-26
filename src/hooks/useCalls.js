import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export function useCalls(filters = {}) {
  return useQuery({
    queryKey: ['calls', filters],
    queryFn: async () => {
      let query = supabase
        .from('calls')
        .select('*, campaigns(name)')
        .order('created_at', { ascending: false });

      if (filters.dateFrom) {
        query = query.gte('created_at', filters.dateFrom);
      }
      if (filters.dateTo) {
        query = query.lte('created_at', filters.dateTo);
      }
      if (filters.outcomes?.length) {
        query = query.in('outcome', filters.outcomes);
      }
      if (filters.truckType) {
        query = query.eq('truck_type', filters.truckType);
      }
      if (filters.campaignId) {
        query = query.eq('campaign_id', filters.campaignId);
      }
      if (filters.minScore != null) {
        query = query.gte('lead_score', filters.minScore);
      }
      if (filters.maxScore != null) {
        query = query.lte('lead_score', filters.maxScore);
      }
      if (filters.search) {
        query = query.or(
          `customer_phone.ilike.%${filters.search}%,customer_name.ilike.%${filters.search}%`
        );
      }
      if (filters.limit) {
        query = query.limit(filters.limit);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
}

export function useCall(id) {
  return useQuery({
    queryKey: ['call', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('calls')
        .select('*, campaigns(name)')
        .eq('id', id)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });
}

export function useUpdateCall() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }) => {
      const { data, error } = await supabase
        .from('calls')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calls'] });
    },
  });
}
