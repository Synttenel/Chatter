require("dotenv").config();

const express = require("express");
const cors = require("cors");

const messageRoutes = require("./routes/messages");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Lido com sucesso"
    });
});

// Rotas da aplicação
app.use("/messages", messageRoutes);

// Porta do servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});