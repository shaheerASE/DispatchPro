import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export function useDNC(search = '') {
  return useQuery({
    queryKey: ['dnc', search],
    queryFn: async () => {
      let query = supabase
        .from('dnc_list')
        .select('*')
        .order('created_at', { ascending: false });

      if (search) {
        query = query.ilike('phone', `%${search}%`);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
}

export function useAddDNC() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ phone, reason = 'manual' }) => {
      const { data, error } = await supabase
        .from('dnc_list')
        .upsert({ phone, reason, added_by: 'manual' }, { onConflict: 'phone' })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dnc'] });
    },
  });
}

export function useRemoveDNC() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const { error } = await supabase.from('dnc_list').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dnc'] });
    },
  });
}

export function useCheckDNC() {
  return useMutation({
    mutationFn: async (phones) => {
      const { data, error } = await supabase
        .from('dnc_list')
        .select('phone')
        .in('phone', phones);
      if (error) throw error;
      return new Set((data || []).map((d) => d.phone));
    },
  });
}
