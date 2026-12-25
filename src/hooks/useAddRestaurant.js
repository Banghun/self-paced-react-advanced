import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postRestaurant } from '../api/restaurants';
import { RESTAURANTS_QUERY_KEY } from '../constants/queryKeys';

export function useAddRestaurant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postRestaurant,
    // return을 해야 목록을 다시 받아올 때까지 isPending이 유지된다
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: RESTAURANTS_QUERY_KEY });
    },
  });
}
