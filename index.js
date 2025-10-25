const express = require('express');
const livereload = require('livereload');
const connectLivereload = require('connect-livereload');

const app = express();
const PORT = 5000;
const nameAPI = `http://localhost:${PORT}/`


// SETUP LIVE RELOAD SERVER
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(__dirname);
app.use(connectLivereload());

// REFRESH BROWSER AUTOMATIC
liveReloadServer.server.once("connection", () => {
    setTimeout(() => {
        liveReloadServer.refresh("/");
    },100);
})

app.get('/', (req, res) => {
    res.send('Welcome to my node.js !')
});

app.get('/hello', (req, res) => {
    res.send('Hello World!')
});

app.get('/product', (req, res) => {
    res.send('Hello Route product!')
});

app.listen(PORT, () => {
    console.log(`Server Running at ${nameAPI}`)
})