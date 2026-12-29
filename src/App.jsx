import './App.css';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import RestaurantList from './components/RestaurantList';
import RestaurantDetailModal from './components/RestaurantDetailModal';
import AddRestaurantModal from './components/AddRestaurantModal';
import CustomPointer from './components/CustomPointer';
import { useRestaurantStore } from './store/useRestaurantStore';

function App() {
  const selectedRestaurantId = useRestaurantStore(
    (s) => s.selectedRestaurantId,
  );
  const isAddModalOpen = useRestaurantStore((s) => s.isAddModalOpen);

  return (
    <>
      <CustomPointer />
      <Header />
      <main>
        <CategoryFilter />
        <RestaurantList />
      </main>
      <aside>
        {selectedRestaurantId && <RestaurantDetailModal />}
        {isAddModalOpen && <AddRestaurantModal />}
      </aside>
    </>
  );
}

export default App;
