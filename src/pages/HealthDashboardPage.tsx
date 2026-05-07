import { useEffect, useState } from 'react';
import { Form, Input, Button, Select, Card, Spin, Alert, Tabs, Row, Col, Statistic, List, Modal, DatePicker, Typography, message } from 'antd';
import { PlusOutlined, RobotOutlined, CalendarOutlined, FireOutlined, DeleteOutlined } from '@ant-design/icons';
import { useHealth } from '../hooks/useHealth';
import { useMealPlan } from '../hooks/useMealPlan';
import { useCustomRecipes } from '../hooks/useCustomRecipes';
import { useFavorites } from '../hooks/useFavorites';
import { analyzeVitaminDeficits, calculateTDEE } from '../utils/healthUtils';
import dayjs from 'dayjs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { generateRecommendations } from '../utils/recommendationEngine';
import styles from './HealthDashboardPage.module.css';

const { Option } = Select;
const { TextArea } = Input;

const HealthDashboardPage = () => {
  const { data, loading, fetchHealthData, updateProfile, addWeightEntry, removeWeightEntry } = useHealth();
  const { items: mealPlan, fetchItems: fetchMealPlan } = useMealPlan();
  const { items: ownRecipes, fetchAll: fetchOwnRecipes } = useCustomRecipes();
  const { items: favorites, fetchFavorites } = useFavorites();

  const [profileForm] = Form.useForm();
  const [weightModalOpen, setWeightModalOpen] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [todayCalories, setTodayCalories] = useState(0);

  useEffect(() => {
    fetchHealthData();
    fetchMealPlan();
    fetchOwnRecipes();
    fetchFavorites();
  }, []);

  useEffect(() => {
    if (data?.profile) {
      profileForm.setFieldsValue(data.profile);
    }
  }, [data]);

  useEffect(() => {
    if (mealPlan.length > 0) {
      const todayStr = dayjs().format('YYYY-MM-DD');
      const total = mealPlan
        .filter(item => item.date === todayStr)
        .reduce((sum, item) => sum + (item.calories || 0), 0);
      setTodayCalories(total);
    } else {
      setTodayCalories(0);
    }
  }, [mealPlan]);

  const handleProfileSubmit = async (values: any) => {
    if (!data) return;
    const newProfile = { ...data.profile, ...values, userId: 1 };
    await updateProfile(newProfile);
  };

  const handleAddWeight = async (values: { date: dayjs.Dayjs; weight: number }) => {
    await addWeightEntry({ date: values.date.format('YYYY-MM-DD'), weight: values.weight });
    setWeightModalOpen(false);
    message.success('Вес добавлен');
  };

  const handleDeleteWeight = async (date: string) => {
    Modal.confirm({
      title: 'Удалить запись?',
      content: `Удалить вес за ${date}?`,
      onOk: async () => {
        await removeWeightEntry(date);
        message.success('Запись удалена');
      },
    });
  };

  const getAiRecommendation = () => {
    const deficits = analyzeVitaminDeficits(mealPlan, ownRecipes);
    const recommendation = generateRecommendations(deficits);
    setAiRecommendation(recommendation);
  };

  if (loading) return <Spin size="large" className={styles.spinner} />;
  if (!data) return <Alert message="Нет данных" type="error" showIcon />;

  const tdee = data.profile.dailyCalorieTarget || calculateTDEE(data.profile);
  const deficits = analyzeVitaminDeficits(mealPlan, ownRecipes);

  const weightChartData = data.weightHistory
    ? [...data.weightHistory].sort((a, b) => dayjs(a.date).diff(dayjs(b.date))).map(w => ({ date: dayjs(w.date).format('DD.MM'), weight: w.weight }))
    : [];

  const tabItems = [
    {
      key: 'profile',
      label: 'Анкета',
      children: (
        <Card>
          <Form form={profileForm} layout="vertical" onFinish={handleProfileSubmit}>
            <Form.Item name="sex" label="Пол" rules={[{ required: true }]}>
              <Select><Option value="female">Женский</Option><Option value="male">Мужской</Option></Select>
            </Form.Item>
            <Form.Item name="age" label="Возраст" rules={[{ required: true }]}>
              <Input type="number" />
            </Form.Item>
            <Form.Item name="height" label="Рост (см)" rules={[{ required: true }]}>
              <Input type="number" />
            </Form.Item>
            <Form.Item name="weight" label="Вес (кг)" rules={[{ required: true }]}>
              <Input type="number" />
            </Form.Item>
            <Form.Item name="activityLevel" label="Активность" rules={[{ required: true }]}>
              <Select>
                <Option value="sedentary">Минимальная</Option>
                <Option value="light">Лёгкая</Option>
                <Option value="moderate">Средняя</Option>
                <Option value="active">Высокая</Option>
              </Select>
            </Form.Item>
            <Form.Item name="goal" label="Цель" rules={[{ required: true }]}>
              <Select>
                <Option value="lose">Похудение</Option>
                <Option value="maintenance">Поддержание</Option>
                <Option value="gain">Набор массы</Option>
              </Select>
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit">Сохранить</Button>
            </Form.Item>
          </Form>
        </Card>
      ),
    },
    {
      key: 'dashboard',
      label: 'Дашборд',
      children: (
        <>
          <Row gutter={16}>
            <Col span={12}>
              <Statistic
                title="Норма калорий в день"
                value={tdee}
                suffix="ккал"
                prefix={<FireOutlined />}
              />
            </Col>
            <Col span={12}>
              <Statistic
                title="Потреблено сегодня"
                value={todayCalories}
                suffix="ккал"
                prefix={<CalendarOutlined />}
              />
            </Col>
          </Row>

          <Row className={styles.statisticRow}>
            <Col span={24}>
              <Card title="График веса">
                {weightChartData.length ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={weightChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis domain={['auto', 'auto']} />
                      <Tooltip />
                      <Line type="monotone" dataKey="weight" stroke="#8884d8" />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className={styles.emptyHistory}>Нет данных о весе. Добавьте вес через кнопку ниже.</div>
                )}
              </Card>
            </Col>
          </Row>

          <Row className={styles.statisticRow}>
            <Col span={24}>
              <Card title="Дефицит витаминов (на основе плана питания)">
                {deficits.length ? (
                  <List
                    dataSource={deficits}
                    renderItem={d => (
                      <List.Item>
                        <strong>{d.vitamin}</strong> – дефицит {d.deficitPercent}% – {d.recommendation}
                      </List.Item>
                    )}
                  />
                ) : (
                  <div className={styles.emptyHistory}>Отлично! Дефицитов не обнаружено.</div>
                )}
              </Card>
            </Col>
          </Row>

          <Row className={styles.statisticRow}>
            <Col span={24}>
              <Card
                title="История веса"
                extra={
                  <Button icon={<PlusOutlined />} onClick={() => setWeightModalOpen(true)}>
                    Записать вес
                  </Button>
                }
              >
                {data.weightHistory?.map(w => (
                  <div key={w.date} className={styles.historyItem}>
                    <span>{w.date}: {w.weight} кг</span>
                    <Button type="text" danger icon={<DeleteOutlined />} onClick={() => handleDeleteWeight(w.date)} size="small" />
                  </div>
                ))}
                {(!data.weightHistory || data.weightHistory.length === 0) && <div className={styles.emptyHistory}>Нет записей</div>}
              </Card>
            </Col>
          </Row>

          <Row className={styles.statisticRow}>
            <Col span={24}>
              <Card
                title="ИИ-помощник"
                extra={
                  <Button icon={<RobotOutlined />} onClick={getAiRecommendation}>
                    Получить рекомендацию
                  </Button>
                }
              >
                {aiRecommendation && <TextArea rows={6} value={aiRecommendation} readOnly />}
              </Card>
            </Col>
          </Row>
        </>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <Tabs items={tabItems} defaultActiveKey="profile" />
      <Modal
        title="Добавить вес"
        open={weightModalOpen}
        onCancel={() => setWeightModalOpen(false)}
        footer={null}
      >
        <Form onFinish={handleAddWeight} initialValues={{ date: dayjs() }}>
          <Form.Item name="date" label="Дата" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="weight" label="Вес (кг)" rules={[{ required: true }]}>
            <Input type="number" step={0.1} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">Сохранить</Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default HealthDashboardPage;