const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUB = process.env.GHOSTSWAP_PUBLIC_KEY;
const SEC = process.env.GHOSTSWAP_SECRET;
const PAIRS = [
  { from: 'btc', amount: 0.01, label: '0.01 BTC' },
  { from: 'eth', amount: 0.1, label: '0.1 ETH' },
  { from: 'usdterc20', amount: 100, label: '100 USDT' },
  { from: 'sol', amount: 1, label: '1 SOL' },
  { from: 'ltc', amount: 1, label: '1 LTC' }
];

async function quote(from, amount) {
  const r = await fetch('https://partners-api.ghostswap.io/v1/quotes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + PUB + ':' + SEC
    },
    body: JSON.stringify({ from, to: 'xmr', amountFrom: amount })
  });
  const d = await r.json();
  return d && d.quote ? d.quote.amountUserReceives : null;
}

const server = http.createServer(async (req, res) => {
  if (req.url === '/api/rate') {
    try {
      const rates = [];
      for (const p of PAIRS) {
        const amount = await quote(p.from, p.amount);
        if (amount) rates.push({ label: p.label, amount });
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ rates }));
    } catch (e) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ rates: [] }));
    }
    return;
  }
  const file = path.join(__dirname, 'public', 'index.html');
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(500); res.end('error'); return; }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
});
server.listen(PORT, () => console.log('Swap Sahayak chal raha hai, port ' + PORT));
