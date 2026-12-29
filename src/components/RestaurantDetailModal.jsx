import styled from 'styled-components';
import Modal from './Modal';
import { ButtonContainer, PrimaryButton } from './Button';
import { useRestaurant } from '../hooks/useRestaurants';
import { useRestaurantStore } from '../store/useRestaurantStore';
import { textBody } from '../styles/typography';

function RestaurantDetailModal() {
  const selectedRestaurantId = useRestaurantStore(
    (s) => s.selectedRestaurantId,
  );
  const clearSelectedRestaurant = useRestaurantStore(
    (s) => s.clearSelectedRestaurant,
  );
  const { data: restaurant } = useRestaurant(selectedRestaurantId);

  // 보고 있는 동안 다른 사용자가 삭제하면 목록에서 찾을 수 없다
  const title = restaurant ? restaurant.name : '삭제된 음식점이에요.';

  return (
    <Modal title={title} onClose={clearSelectedRestaurant}>
      {restaurant && <Description>{restaurant.description}</Description>}
      <ButtonContainer>
        <PrimaryButton type="button" onClick={clearSelectedRestaurant}>
          확인
        </PrimaryButton>
      </ButtonContainer>
    </Modal>
  );
}

const Description = styled.p`
  ${textBody}
  margin-bottom: 24px;
`;

export default RestaurantDetailModal;
