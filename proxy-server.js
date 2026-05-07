// proxy-server.js
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();
app.use(cors());
app.use(express.json());
const PORT = 3001;

app.get('/api/spoonacular/:endpoint', async (req, res) => {
  const endpoint = req.params.endpoint;
  const params = new URLSearchParams(req.query);
  const url = `https://api.spoonacular.com/recipes/${endpoint}?${params.toString()}`;
  console.log(`🔄 Прокси запрос: ${url}`);
  try {
    const response = await axios.get(url, { timeout: 10000 });
    console.log(`✅ Успех от Spoonacular: ${response.status}`);
    res.json(response.data);
  } catch (error) {
    console.error(`❌ Ошибка прокси: ${error.message}`);
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});
app.listen(PORT, () => console.log(`🚀 Прокси-сервер запущен на http://localhost:${PORT}`));