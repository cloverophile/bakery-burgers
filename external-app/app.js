const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const port = 3000;

app.get('/', (req, res) => {
	res.redirect("/page?q=index.html")
})

app.get('/page', async (req, res) => {
    const q = req.query.q;
    if (!q) {
        return res.status(400).send('Query is required');
    }

    if (q.startsWith('http')) {
        try {
            const response = await axios.get(q);
            res.send(response.data);
        } catch (error) {
            res.status(500).send('Error fetching external page');
        }
    } else {
        res.sendFile(path.join(__dirname, q));
    }
});

app.listen(port, () => {
    console.log(`SSRF app listening at http://localhost:${port}`);
});
