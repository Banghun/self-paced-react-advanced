import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getRestaurants, postRestaurant } from '../api/restaurants';
import { RESTAURANTS_QUERY_KEY } from '../constants/queryKeys';

export function useRestaurants() {
  const queryClient = useQueryClient();
  const {
    data: restaurants,
    isPending: isLoading,
    error,
  } = useQuery({
    queryKey: RESTAURANTS_QUERY_KEY,
    queryFn: getRestaurants,
  });

  const addRestaurant = async (newRestaurant) => {
    await postRestaurant(newRestaurant);
    await queryClient.invalidateQueries({ queryKey: RESTAURANTS_QUERY_KEY });
  };

  return { restaurants, isLoading, error, addRestaurant };
}
