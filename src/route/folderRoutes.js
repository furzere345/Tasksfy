const express = require('express');
const router = express.Router();
const { loadFolders, addFolder, deleteFolder } = require('../services/folders');

router.use((req, res, next) => {
  const userId = req.headers['x-user-id'];
  if (!userId) {
    return res.status(400).json({ error: 'En-tête x-user-id manquant' });
  }
  req.userId = userId;
  next();
});

router.get('/', async (req, res) => {
  try {
    const folders = await loadFolders(req.userId);
    res.json(folders);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors du chargement des dossiers' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Le nom du dossier est requis' });
    }
    const newFolder = await addFolder(name.trim(), req.userId);
    res.status(201).json(newFolder);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la création du dossier' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await deleteFolder(req.params.id, req.userId);
    if (!deleted) {
      return res.status(404).json({ error: 'Dossier introuvable' });
    }
    res.json({ message: 'Dossier supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la suppression du dossier' });
  }
});

module.exports = router;