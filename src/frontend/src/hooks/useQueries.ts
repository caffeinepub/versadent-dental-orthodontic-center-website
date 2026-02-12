import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useCreateAppointmentRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      email: string;
      treatmentRequired: string;
      preferredDate: string;
      message: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      await actor.createAppointmentRequest(
        data.name,
        data.phone,
        data.email,
        data.treatmentRequired,
        data.preferredDate,
        data.message
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    }
  });
}
