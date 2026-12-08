const express = require('express');
const { loadTasks, addTasks, completeTask, deleteTask } = require('../services/tasks');

const router = express.Router();

// Middleware : vérifie et extrait x-user-id pour toutes les routes /api/tasks
router.use((req, res, next) => {
    const userId = req.headers['x-user-id'];
    if (!userId) {
        return res.status(400).json({ error: 'Identifiant utilisateur (x-user-id) manquant' });
    }
    req.userId = userId;
    next();
});

router.get('/', async (req, res) => {
    try {
        const tasks = await loadTasks(req.userId);
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const { title, folderId, deadline } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({ error: 'Titre manquant' });
        }

        const newTask = await addTasks(title.trim(), req.userId, folderId, deadline);
        res.status(201).json(newTask);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { done } = req.body;
        const updatedTask = await completeTask(id, done, req.userId);
        if (!updatedTask) {
            return res.status(404).json({ error: 'Tâche introuvable' });
        }
        res.json(updatedTask);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const deletedTask = await deleteTask(id, req.userId);
        if (!deletedTask) {
            return res.status(404).json({ error: 'Tâche introuvable' });
        }
        res.json({ message: 'Tâche supprimée' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;