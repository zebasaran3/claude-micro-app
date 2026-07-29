const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve the static dashboard
app.use(express.static(path.join(__dirname, 'public')));

// Which coins to track (CoinGecko IDs)
const COINS = ['bitcoin', 'ethereum', 'solana', 'dogecoin', 'cardano'];

// Proxy endpoint: fetches live market data from CoinGecko
app.get('/api/coins', async (req, res) => {
  try {
    const ids = COINS.join(',');
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&sparkline=false&price_change_percentage=24h`;

    const response = await fetch(url, {
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) {
      throw new Error(`CoinGecko responded with status ${response.status}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('Error fetching CoinGecko data:', err.message);
    res.status(502).json({ error: 'Failed to fetch data from CoinGecko' });
  }
});

app.listen(PORT, () => {
  console.log(`Dashboard running at http://localhost:${PORT}`);
});
