// src/pages/RecipesPage.tsx
import { useEffect, useState } from 'react';
import { Input, Spin, Row, Col, Typography, Modal } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useRecipes } from '../hooks/useRecipes';
import { useFavorites } from '../hooks/useFavorites';
import RecipeCard from '../components/RecipeCard/RecipeCard';
import styles from './RecipesPage.module.css';

const { Search } = Input;
const { Title, Text, Paragraph } = Typography;

const RecipesPage = () => {
  const { searchResults, searchLoading, searchQuery, searchRecipes } = useRecipes();
  const { isFavorite, fetchFavorites } = useFavorites();

  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  useEffect(() => {
    searchRecipes('');
    fetchFavorites();
  }, []);

  const onSearch = (value: string) => {
    if (value) searchRecipes(value);
    else searchRecipes('');
  };

  const handleCardClick = (recipe: any) => {
    setSelectedRecipe(recipe);
    setDetailModalOpen(true);
  };

  const getImageUrl = (url: string) => {
    if (!url) return 'https://via.placeholder.com/300x200?text=No+Image';
    if (url.startsWith('http')) return url.replace(/^http:/, 'https:');
    return url;
  };

  return (
    <div className={styles.container}>
      
      <div className={styles.stickyHeader}>
        <div className={styles.headerContent}>
          <Title level={2} className={styles.appTitle}>Кулинарная книга</Title>
          <Search
            placeholder="Найти рецепт (суп, пицца, выпечка...)"
            allowClear
            enterButton={<SearchOutlined />}
            size="large"
            onSearch={onSearch}
            className={styles.searchInput}
          />
        </div>
      </div>

      {searchLoading ? (
        <Spin size="large" className={styles.spinnerCentered} />
      ) : searchResults.length > 0 ? (
        <Row gutter={[16, 16]} className={styles.resultsGrid}>
          {searchResults.map((recipe) => (
            <Col xs={24} sm={12} md={8} lg={6} key={recipe.id}>
              <RecipeCard
                id={recipe.id}
                title={recipe.title}
                image={recipe.image}
                extraInfo={`${recipe.calories || '?'} ккал · ${recipe.prepTime || '?'} мин`}
                isFavorite={isFavorite(recipe.id)}
                onCardClick={() => handleCardClick(recipe)}
                showFavoriteButton={true}
              />
            </Col>
          ))}
        </Row>
      ) : searchQuery ? (
        <div className={styles.emptyState}>Ничего не найдено</div>
      ) : (
        <div className={styles.emptyState}>Введите запрос для поиска рецептов</div>
      )}

      <Modal
        title={selectedRecipe?.title}
        open={detailModalOpen}
        onCancel={() => setDetailModalOpen(false)}
        footer={null}
        width={700}
      >
        {selectedRecipe && (
          <>
            <img
              src={getImageUrl(selectedRecipe.image)}
              alt={selectedRecipe.title}
              className={styles.modalImage}
              onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/300x200?text=No+Image')}
            />
            <Paragraph><Text strong>Ингредиенты:</Text> {selectedRecipe.ingredients?.join(', ') || 'Не указаны'}</Paragraph>
            <Paragraph><Text strong>Инструкция:</Text> {selectedRecipe.instructions || 'Не указана'}</Paragraph>
            <Paragraph><Text strong>Время приготовления:</Text> {selectedRecipe.prepTime || '—'} минут</Paragraph>
            <Paragraph><Text strong>Калории на порцию:</Text> {selectedRecipe.calories || '—'} ккал</Paragraph>
            <Paragraph><Text strong>Витамины:</Text> {selectedRecipe.vitamins?.join(', ') || '—'}</Paragraph>
          </>
        )}
      </Modal>
    </div>
  );
};

export default RecipesPage;