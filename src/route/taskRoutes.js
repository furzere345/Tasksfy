const express = require('express');
const { loadTasks, addTasks, completeTask, deleteTask } = require('../services/tasks');

const router = express.Router();

router.get('/', (req, res) => {
    const tasks = loadTasks();
    res.json(tasks);
});

router.post('/', (req, res) => {
    const title = req.body.title;
    if (!title) {
        return res.status(400).json({ error: 'Titre manquant' });
    }
    addTasks(title);
    res.status(201).json({ message: 'Tâche ajoutée' });
});


router.patch('/:id', (req, res) => {
    const id = req.params.id;
    completeTask(id);
    res.json({ message: 'Tâche validée' });
});

router.delete('/:id', (req, res) => {
    const id = req.params.id;
    deleteTask(id);
    res.json({ message: 'Tâche supprimée' });
});
module.exports = router;
