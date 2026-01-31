const express = require('express');
const fetch = require('node-fetch'); // Certifique-se de instalar este pacote
const app = express();

// Defina a porta do aplicativo
const PORT = process.env.PORT || 3000;

// Rota para encaminhar requisições
app.get('/api', async (req, res) => {
    try {
        const response = await fetch('https://ascensao.gt.tc/api', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const data = await response.json();
        res.status(200).json(data); // Envia os dados para o bot
    } catch (error) {
        console.error('Relay Error:', error);
        res.status(500).json({ error: 'Erro ao acessar a API original' });
    }
});

app.listen(PORT, () => {
    console.log(`Relay funcionando na porta ${PORT}`);
});