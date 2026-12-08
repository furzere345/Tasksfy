require('dotenv').config();
const express = require('express');
const path = require('path');
const router = require('./route/taskRoutes');
const folderRoutes = require('./route/folderRoutes');
const mongoose = require ('mongoose');
const app = express();

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connecté à MongoDB");
        app.listen(3000, () => console.log("Serveur lancé sur le port 3000"));
    })
    .catch(err => console.error(err));

app.use('/api/folders',folderRoutes);
app.use(express.json());
app.use(express.static(path.join( __dirname, '../public')));
app.use('/api/tasks',router);
