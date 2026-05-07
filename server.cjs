const jsonServer = require('json-server');
const express = require('express');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(express.json({ limit: '50mb' }));

// Демо-эндпоинт для анализа рецептов
server.post('/api/analyze-recipe', async (req, res) => {
    console.log('🔍 Анализ рецепта (демо-режим)');
    const randomCalories = Math.floor(Math.random() * (800 - 200 + 1) + 200);
    const allVitamins = ['A', 'B1', 'B2', 'B6', 'B12', 'C', 'D', 'E', 'K'];
    const shuffled = [...allVitamins];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const randomVitamins = shuffled.slice(0, Math.floor(Math.random() * 4) + 1);
    res.json({ calories: randomCalories, vitamins: randomVitamins });
});

server.use(middlewares);
server.use(router);
server.listen(3000, () => console.log('✅ Сервер с демо-анализом запущен на порту 3000'));