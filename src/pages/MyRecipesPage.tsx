import { useEffect, useState } from 'react';
import { Row, Col, Card, Button, Input, Modal, Form, Spin, Typography, message, Tabs, Space } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined, BulbOutlined } from '@ant-design/icons';
import { useFavorites } from '../hooks/useFavorites';
import { useCustomRecipes } from '../hooks/useCustomRecipes';
import type { Recipe } from '../domain/types';
import { analyzeRecipeText } from '../api/geminiVisionService';
import styles from './MyRecipesPage.module.css';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const MyRecipesPage = () => {
  const { items: favorites, loading: favLoading, fetchFavorites, removeFavorite } = useFavorites();
  const { items: ownRecipes, loading: ownLoading, fetchAll, add, update, deleteRecipe: deleteOwn } = useCustomRecipes();

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);
  const [form] = Form.useForm();

  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    fetchFavorites();
    fetchAll();
  }, []);

  const filteredFavorites = favorites.filter(fav =>
    fav.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredOwn = ownRecipes.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteFavorite = async (id: string, title: string) => {
    await removeFavorite(id);
    message.success(`"${title}" удалён из избранного`);
  };

  const handleDeleteOwn = async (id: string, name: string) => {
    Modal.confirm({
      title: 'Удалить рецепт?',
      content: `Удалить "${name}"?`,
      onOk: async () => {
        await deleteOwn(id);
        message.success('Рецепт удалён');
      },
    });
  };

  const showAddModal = () => {
    setEditingRecipe(null);
    form.resetFields();
    setUploadedImage(null);
    setIsModalOpen(true);
  };

  const showEditModal = (recipe: Recipe) => {
    setEditingRecipe(recipe);
    form.setFieldsValue({
      name: recipe.name,
      ingredients: recipe.ingredients.join(', '),
      instructions: recipe.instructions,
      prepTime: recipe.prepTime,
      caloriesPerServing: recipe.caloriesPerServing,
      vitamins: recipe.vitamins.join(', '),
      imageUrl: recipe.imageUrl,
    });
    setUploadedImage(recipe.imageUrl || null);
    setIsModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    const name = form.getFieldValue('name');
    const ingredients = form.getFieldValue('ingredients');
    if (!name || !ingredients) {
      message.warning('Введите название и ингредиенты для анализа');
      return;
    }
    setAnalyzing(true);
    try {
      const result = await analyzeRecipeText(name, ingredients);
      form.setFieldsValue({
        caloriesPerServing: result.calories,
        vitamins: result.vitamins.join(', ')
      });
      message.success('Калории и витамины определены ИИ');
    } catch (err) {
      message.error('Ошибка анализа');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSubmit = async (values: any) => {
    let imageUrl = values.imageUrl;
    if (uploadedImage && !imageUrl) {
      imageUrl = uploadedImage;
    }
    const recipeData = {
      name: values.name,
      ingredients: values.ingredients.split(',').map((i: string) => i.trim()),
      instructions: values.instructions,
      prepTime: values.prepTime,
      caloriesPerServing: values.caloriesPerServing,
      vitamins: values.vitamins ? values.vitamins.split(',').map((v: string) => v.trim()) : [],
      imageUrl: imageUrl || '',
    };
    try {
      if (editingRecipe) {
        await update(editingRecipe.id, recipeData);
        message.success('Рецепт обновлён');
      } else {
        await add(recipeData as Omit<Recipe, 'id'>);
        message.success('Рецепт добавлен');
      }
      await fetchAll();
      setIsModalOpen(false);
      form.resetFields();
      setUploadedImage(null);
    } catch (err) {
      console.error(err);
      message.error('Ошибка при сохранении');
    }
  };

  const getImageUrl = (url: string | undefined) => {
    if (!url) return 'https://via.placeholder.com/300x200?text=No+Image';
    return url;
  };

  const showDetails = (item: any, type: 'favorite' | 'own') => {
    if (type === 'favorite') {
      setSelectedItem({
        title: item.title,
        image: item.image,
        ingredients: item.ingredients?.join(', ') || 'Не указаны',
        instructions: item.instructions || 'Инструкция не сохранена',
        prepTime: item.prepTime || '—',
        calories: item.calories || '—',
        vitamins: item.vitamins?.join(', ') || '—',
      });
    } else {
      setSelectedItem({
        title: item.name,
        image: item.imageUrl,
        ingredients: item.ingredients.join(', '),
        instructions: item.instructions,
        prepTime: item.prepTime,
        calories: item.caloriesPerServing,
        vitamins: item.vitamins.join(', ') || '—',
      });
    }
    setDetailModalOpen(true);
  };

  if (favLoading || ownLoading) return <Spin size="large" className={styles.spinnerCentered} />;

  const tabItems = [
    {
      key: 'favorites',
      label: `Избранное (${filteredFavorites.length})`,
      children: (
        <Row gutter={[16, 16]} className={styles.grid}>
          {filteredFavorites.map(fav => (
            <Col xs={24} sm={12} md={8} lg={6} key={fav.id}>
              <Card
                hoverable
                cover={<img alt={fav.title} src={getImageUrl(fav.image)} className={styles.cardImage} />}
                onClick={() => showDetails(fav, 'favorite')}
                actions={[
                  <Button
                    danger
                    icon={<DeleteOutlined />}
                    onClick={(e) => { e.stopPropagation(); handleDeleteFavorite(fav.id, fav.title); }}
                  >
                    Удалить
                  </Button>
                ]}
              >
                <Card.Meta title={fav.title} />
              </Card>
            </Col>
          ))}
          {filteredFavorites.length === 0 && <div className={styles.emptyText}>Нет избранных рецептов</div>}
        </Row>
      ),
    },
    {
      key: 'own',
      label: `Мои рецепты (${filteredOwn.length})`,
      children: (
        <>
          <Button type="primary" icon={<PlusOutlined />} onClick={showAddModal} className={styles.addButton}>
            Добавить свой рецепт
          </Button>
          <Row gutter={[16, 16]} className={styles.grid}>
            {filteredOwn.map(recipe => (
              <Col xs={24} sm={12} md={8} lg={6} key={recipe.id}>
                <Card
                  hoverable
                  cover={<img alt={recipe.name} src={getImageUrl(recipe.imageUrl)} className={styles.cardImage} />}
                  onClick={() => showDetails(recipe, 'own')}
                >
                  <Card.Meta title={recipe.name} description={`${recipe.caloriesPerServing || '?'} ккал · ${recipe.prepTime} мин`} />
                  <div className={styles.cardButtons}>
                    <Button icon={<EditOutlined />} onClick={(e) => { e.stopPropagation(); showEditModal(recipe); }}>
                      Редактировать
                    </Button>
                    <Button danger icon={<DeleteOutlined />} onClick={(e) => { e.stopPropagation(); handleDeleteOwn(recipe.id, recipe.name); }}>
                      Удалить
                    </Button>
                  </div>
                </Card>
              </Col>
            ))}
            {filteredOwn.length === 0 && <div className={styles.emptyText}>Нет своих рецептов. Добавьте первый!</div>}
          </Row>
        </>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Title level={2}>Мои рецепты</Title>
        <Input.Search
          placeholder="Поиск по названию"
          allowClear
          className={styles.searchInput}
          onSearch={setSearchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <Tabs defaultActiveKey="favorites" items={tabItems} />

      <Modal
        title={editingRecipe ? 'Редактировать рецепт' : 'Новый рецепт'}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setUploadedImage(null);
          form.resetFields();
        }}
        footer={null}
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item name="name" label="Название" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="ingredients" label="Ингредиенты (через запятую)" rules={[{ required: true }]}>
            <TextArea rows={3} />
          </Form.Item>
          <Form.Item name="instructions" label="Инструкция" rules={[{ required: true }]}>
            <TextArea rows={4} />
          </Form.Item>
          <Form.Item>
            <Button
              onClick={handleAnalyze}
              loading={analyzing}
              icon={<BulbOutlined />}
              type="default"
            >
              Анализировать калории и витамины (ИИ)
            </Button>
          </Form.Item>
          <Form.Item name="prepTime" label="Время приготовления (мин)" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="caloriesPerServing" label="Калорий на порцию">
            <Input type="number" />
          </Form.Item>
          <Form.Item name="vitamins" label="Витамины (через запятую)">
            <Input />
          </Form.Item>
          
          <Form.Item name="imageUrl" label="URL фото">
            <Input placeholder="https://..." />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">Сохранить</Button>
              <Button onClick={() => setIsModalOpen(false)}>Отмена</Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={selectedItem?.title}
        open={detailModalOpen}
        onCancel={() => setDetailModalOpen(false)}
        footer={null}
        width={700}
      >
        {selectedItem && (
          <>
            <img
              src={getImageUrl(selectedItem.image)}
              alt={selectedItem.title}
              className={styles.modalImage}
              onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/300x200?text=No+Image')}
            />
            <Paragraph><Text strong>Ингредиенты:</Text> {selectedItem.ingredients}</Paragraph>
            <Paragraph><Text strong>Инструкция:</Text> {selectedItem.instructions}</Paragraph>
            <Paragraph><Text strong>Время приготовления:</Text> {selectedItem.prepTime} {typeof selectedItem.prepTime === 'number' ? 'минут' : ''}</Paragraph>
            <Paragraph><Text strong>Калории на порцию:</Text> {selectedItem.calories} {typeof selectedItem.calories === 'number' ? 'ккал' : ''}</Paragraph>
            <Paragraph><Text strong>Витамины:</Text> {selectedItem.vitamins}</Paragraph>
          </>
        )}
      </Modal>
    </div>
  );
};

export default MyRecipesPage;