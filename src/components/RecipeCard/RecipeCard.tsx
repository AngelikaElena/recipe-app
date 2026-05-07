import { Card, Button, message } from 'antd';
import { HeartOutlined, HeartFilled } from '@ant-design/icons';
import { useFavoritesStore } from '../../stores/favoritesStore';

interface RecipeCardProps {
  id: number;
  title: string;
  image: string;
  extraInfo?: string;  // например, "350 ккал · 15 мин"
  isFavorite: boolean;
  onCardClick: () => void;
  showFavoriteButton?: boolean;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ id, title, image, extraInfo, isFavorite, onCardClick, showFavoriteButton = true }) => {
  const { addFavorite, removeFavorite, items: favorites } = useFavoritesStore();

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavorite) {
      const fav = favorites.find(f => f.apiRecipeId === id);
      if (fav) await removeFavorite(fav.id);
      message.success('Удалено из избранного');
    } else {
      await addFavorite({ apiRecipeId: id, title, image });
      message.success('Добавлено в избранное');
    }
  };

  const getImageUrl = (url: string) => url?.replace(/^http:/, 'https:') || 'https://via.placeholder.com/300x200?text=No+Image';

  return (
    <Card
      hoverable
      cover={<img alt={title} src={getImageUrl(image)} style={{ height: 180, objectFit: 'cover' }} />}
      onClick={onCardClick}
      actions={showFavoriteButton ? [
        <Button
          type="text"
          icon={isFavorite ? <HeartFilled style={{ color: 'red' }} /> : <HeartOutlined />}
          onClick={handleToggleFavorite}
        >
          {isFavorite ? 'В избранном' : 'В избранное'}
        </Button>
      ] : []}
    >
      <Card.Meta title={title} description={extraInfo} />
    </Card>
  );
};

export default RecipeCard;