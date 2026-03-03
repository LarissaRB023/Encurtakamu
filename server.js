const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/resolver", async (req, res) => {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({ error: "URL não fornecida" });
        }

        const response = await axios.get(url, {
            maxRedirects: 10,
            validateStatus: null
        });

        res.json({
            finalUrl: response.request.res.responseUrl
        });

    } catch (err) {
        res.status(500).json({ error: "Erro ao analisar link" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});