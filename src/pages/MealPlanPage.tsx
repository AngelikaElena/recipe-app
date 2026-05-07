import { useEffect, useState } from 'react';
import { Row, Col, Card, Button, Modal, Select, DatePicker, Space, Typography, Spin, Alert, message } from 'antd';
import { PlusOutlined, DeleteOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';
import { useMealPlan } from '../hooks/useMealPlan';
import { useCustomRecipes } from '../hooks/useCustomRecipes';
import { useFavorites } from '../hooks/useFavorites';
import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/ru';
import styles from './MealPlanPage.module.css';

dayjs.locale('ru');
const { Title, Text } = Typography;
const { Option } = Select;

const mealTypes = [
  { value: 'breakfast', label: 'Завтрак' },
  { value: 'lunch', label: 'Обед' },
  { value: 'dinner', label: 'Ужин' },
  { value: 'snack', label: 'Перекус' },
];

const weekDays = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];

const MealPlanPage = () => {
  const { items, loading, error, fetchItems, addItem, deleteItem } = useMealPlan();
  const { items: ownRecipes, fetchAll: fetchOwnRecipes } = useCustomRecipes();
  const { items: favorites, fetchFavorites } = useFavorites();

  const [currentMonday, setCurrentMonday] = useState<Dayjs>(dayjs().startOf('week'));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
  const [newMeal, setNewMeal] = useState({ mealType: 'breakfast', recipeId: '', recipeSource: 'custom', servings: 1 });

  useEffect(() => {
    fetchItems();
    fetchOwnRecipes();
    fetchFavorites();
  }, []);

  const combinedRecipes = [
    ...ownRecipes.map(r => ({ id: r.id, name: r.name, calories: r.caloriesPerServing, source: 'custom' })),
    ...favorites.map(f => ({ id: f.apiRecipeId.toString(), name: f.title, calories: f.calories || 0, source: 'favorite' }))
  ];

  const openAddModal = () => {
    setNewMeal({ mealType: 'breakfast', recipeId: '', recipeSource: 'custom', servings: 1 });
    setIsModalOpen(true);
  };

  const handleAdd = async () => {
    if (!newMeal.recipeId) {
      message.warning('Выберите рецепт');
      return;
    }
    const selected = combinedRecipes.find(r => r.id === newMeal.recipeId);
    const caloriesPerServing = selected?.calories || 0;
    const totalCalories = caloriesPerServing * newMeal.servings;

    await addItem({
      date: selectedDate.format('YYYY-MM-DD'),
      mealType: newMeal.mealType as any,
      recipeId: newMeal.recipeId,
      recipeSource: newMeal.recipeSource as any,
      servings: newMeal.servings,
      calories: totalCalories,
    });
    setIsModalOpen(false);
    setNewMeal({ mealType: 'breakfast', recipeId: '', recipeSource: 'custom', servings: 1 });
    message.success('Блюдо добавлено в план');
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: 'Удалить приём пищи?',
      onOk: async () => {
        await deleteItem(id);
        message.success('Удалено');
      },
    });
  };

  const weekDates = weekDays.map((_, idx) => currentMonday.add(idx, 'day'));
  const weekStart = weekDates[0].format('DD.MM');
  const weekEnd = weekDates[6].format('DD.MM');

  const getItemsForDate = (date: string) => items.filter(i => i.date === date);

  const goPrevWeek = () => setCurrentMonday(currentMonday.subtract(1, 'week'));
  const goNextWeek = () => setCurrentMonday(currentMonday.add(1, 'week'));

  if (loading && items.length === 0) return <Spin size="large" className={styles.spinnerCentered} />;
  if (error) return <Alert message="Ошибка" description={error} type="error" showIcon />;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Title level={2}>План питания</Title>
        <div className={styles.weekNavigator}>
          <Button icon={<LeftOutlined />} onClick={goPrevWeek}>Пред. неделя</Button>
          <Text strong className={styles.weekRange}>{weekStart} – {weekEnd}</Text>
          <Button icon={<RightOutlined />} onClick={goNextWeek}>След. неделя</Button>
        </div>
      </div>

      <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal} className={styles.addButton}>
        Добавить приём пищи
      </Button>

      <Row gutter={[16, 16]} className={styles.cardGrid}>
        {weekDates.map((date, idx) => {
          const itemsForDay = getItemsForDate(date.format('YYYY-MM-DD'));
          const dayCalories = itemsForDay.reduce((sum, i) => sum + (i.calories || 0), 0);
          return (
            <Col xs={24} sm={12} md={8} lg={6} key={date.format('YYYY-MM-DD')}>
              <Card
                title={`${weekDays[idx]} (${date.format('DD.MM')})`}
                extra={<Text strong className={styles.cardExtra}>{dayCalories} ккал</Text>}
              >
                {itemsForDay.length === 0 ? (
                  <Text type="secondary">Нет блюд</Text>
                ) : (
                  itemsForDay.map(item => {
                    const recipeName = item.recipeSource === 'custom'
                      ? ownRecipes.find(r => r.id === item.recipeId)?.name || 'Неизвестно'
                      : favorites.find(f => f.apiRecipeId.toString() === item.recipeId)?.title || 'Из API';
                    const mealLabel = mealTypes.find(m => m.value === item.mealType)?.label;
                    return (
                      <div key={item.id} className={styles.mealItem}>
                        <span><strong>{mealLabel}:</strong> {recipeName} ({item.servings} порц.)</span>
                        <Button danger size="small" icon={<DeleteOutlined />} onClick={() => handleDelete(item.id)} />
                      </div>
                    );
                  })
                )}
              </Card>
            </Col>
          );
        })}
      </Row>

      <Modal
        title="Добавить блюдо в план"
        open={isModalOpen}
        onOk={handleAdd}
        onCancel={() => {
          setNewMeal({ mealType: 'breakfast', recipeId: '', recipeSource: 'custom', servings: 1 });
          setIsModalOpen(false);
        }}
      >
        <Space direction="vertical" style={{ width: '100%' }}>
          <DatePicker
            value={selectedDate}
            onChange={(date) => setSelectedDate(date || dayjs())}
            className={styles.modalSelect}
          />
          <Select
            placeholder="Тип приёма"
            value={newMeal.mealType}
            onChange={(v) => setNewMeal({ ...newMeal, mealType: v })}
            className={styles.modalSelect}
          >
            {mealTypes.map(m => <Option key={m.value} value={m.value}>{m.label}</Option>)}
          </Select>
          <Select
            placeholder="Выберите рецепт"
            value={newMeal.recipeId || undefined}
            onChange={(v) => {
              const selected = combinedRecipes.find(r => r.id === v);
              setNewMeal({
                ...newMeal,
                recipeId: v,
                recipeSource: selected?.source === 'favorite' ? 'favorite' : 'custom'
              });
            }}
            className={styles.modalSelect}
            showSearch
          >
            {combinedRecipes.map(r => (
              <Option key={r.id} value={r.id}>
                {r.name} {r.source === 'custom' ? '(мой)' : '(избранный)'}
              </Option>
            ))}
          </Select>
          <Select
            placeholder="Количество порций"
            value={newMeal.servings}
            onChange={(v) => setNewMeal({ ...newMeal, servings: v })}
            className={styles.modalSelect}
          >
            {[1, 2, 3, 4].map(s => <Option key={s} value={s}>{s}</Option>)}
          </Select>
        </Space>
      </Modal>
    </div>
  );
};

export default MealPlanPage;