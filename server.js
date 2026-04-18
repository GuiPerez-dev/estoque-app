const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const db = new sqlite3.Database('./estoque.db');

// Criar tabela
db.run(`
CREATE TABLE IF NOT EXISTS movimentacoes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  produto TEXT,
  tipo TEXT,
  quantidade INTEGER,
  movimento TEXT,
  data TEXT
)
`);

// Registrar movimentação
app.post('/movimentar', (req, res) => {
  const { produto, tipo, quantidade, movimento } = req.body;
  const data = new Date().toLocaleString();

  db.run(
    `INSERT INTO movimentacoes (produto, tipo, quantidade, movimento, data)
     VALUES (?, ?, ?, ?, ?)`,
    [produto, tipo, quantidade, movimento, data],
    () => res.send({ ok: true })
  );
});

// Ver estoque
app.get('/estoque', (req, res) => {
  db.all(`
    SELECT produto,
    SUM(CASE WHEN movimento = 'Entrada' THEN quantidade ELSE -quantidade END) as estoque
    FROM movimentacoes
    GROUP BY produto
  `, (err, rows) => {
    res.json(rows);
  });
});

const PORT = 3000;
app.listen(PORT, () => console.log("Servidor rodando na porta " + PORT));