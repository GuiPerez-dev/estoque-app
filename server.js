const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());

// IMPORTANTE: porta dinâmica pro Render
const PORT = process.env.PORT || 3000;

const FILE = 'estoque.json';

// cria arquivo se não existir
if (!fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, JSON.stringify([]));
}

// servir o index.html
app.use(express.static(path.join(__dirname)));

// listar estoque
app.get('/estoque', (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE));
  res.json(data);
});

// adicionar movimentação
app.post('/movimentar', (req, res) => {
  const { produto, tipo, quantidade, movimento } = req.body;
  const data = new Date().toLocaleString();

  const estoque = JSON.parse(fs.readFileSync(FILE));

  estoque.push({
    produto,
    tipo,
    quantidade,
    movimento,
    data
  });

  fs.writeFileSync(FILE, JSON.stringify(estoque));

  res.json({ ok: true });
});

// rota principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});