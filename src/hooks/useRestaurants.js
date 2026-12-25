import { useQuery } from '@tanstack/react-query';
import { getRestaurants } from '../api/restaurants';
import { RESTAURANTS_QUERY_KEY } from '../constants/queryKeys';

export function useRestaurants() {
  return useQuery({
    queryKey: RESTAURANTS_QUERY_KEY,
    queryFn: getRestaurants,
  });
}
