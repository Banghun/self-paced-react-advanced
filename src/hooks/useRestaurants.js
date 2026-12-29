import { useQuery } from '@tanstack/react-query';
import { getRestaurants } from '../api/restaurants';
import { RESTAURANTS_QUERY_KEY } from '../constants/queryKeys';

const ONE_MINUTE = 1000 * 60;

export function useRestaurants() {
  return useQuery({
    queryKey: RESTAURANTS_QUERY_KEY,
    queryFn: getRestaurants,
    // 1분 동안은 캐시를 그대로 쓰고, 1분마다 다른 사용자가 바꾼 내용을 받아온다
    staleTime: ONE_MINUTE,
    refetchInterval: ONE_MINUTE,
  });
}

export function useRestaurant(id) {
  return useQuery({
    queryKey: RESTAURANTS_QUERY_KEY,
    queryFn: getRestaurants,
    // 캐시에 있는 목록에서 필요한 음식점 하나만 골라 쓴다
    select: (restaurants) =>
      restaurants.find((restaurant) => restaurant.id === id),
    staleTime: ONE_MINUTE,
  });
}
