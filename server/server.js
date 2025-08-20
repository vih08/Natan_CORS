const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: 'http://127.0.0.1:5500'
}));

app.get('/produtos', (req, res) => {
  res.json([
    { id: 1, nome: 'Camiseta', preco: 100 },
    { id: 2, nome: 'Calça', preco: 150 },
    { id: 3, nome: 'Tênis', preco: 200 },
  ]);
});

app.listen(5000, () => {
  console.log('Servidor rodando na porta 5000');
});
