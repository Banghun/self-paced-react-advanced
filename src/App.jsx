import './App.css';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import RestaurantList from './components/RestaurantList';
import RestaurantDetailModal from './components/RestaurantDetailModal';
import AddRestaurantModal from './components/AddRestaurantModal';
import CustomPointer from './components/CustomPointer';
import { useRestaurants } from './hooks/useRestaurants';
import { useRestaurantStore } from './store/useRestaurantStore';

function App() {
  const { data: restaurants } = useRestaurants();
  const selectedRestaurantId = useRestaurantStore(
    (s) => s.selectedRestaurantId,
  );
  const clearSelectedRestaurant = useRestaurantStore(
    (s) => s.clearSelectedRestaurant,
  );
  const isAddModalOpen = useRestaurantStore((s) => s.isAddModalOpen);

  const selectedRestaurant = restaurants?.find(
    (restaurant) => restaurant.id === selectedRestaurantId,
  );

  return (
    <>
      <CustomPointer />
      <Header />
      <main>
        <CategoryFilter />
        <RestaurantList />
      </main>
      <aside>
        {selectedRestaurant && (
          <RestaurantDetailModal
            restaurant={selectedRestaurant}
            onClose={clearSelectedRestaurant}
          />
        )}
        {isAddModalOpen && <AddRestaurantModal />}
      </aside>
    </>
  );
}

export default App;
