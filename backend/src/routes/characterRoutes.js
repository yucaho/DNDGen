const express = require('express');
const Character = require('../models/Character');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const characters = await Character.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return res.status(200).json(characters);
  } catch (_error) {
    return res.status(500).json({ error: 'Failed to fetch characters' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, race, characterClass, level, background } = req.body;
    if (!name || !race || !characterClass) {
      return res.status(400).json({ error: 'name, race, and characterClass are required' });
    }

    const character = await Character.create({
      userId: req.user.id,
      name,
      race,
      characterClass,
      level: level || 1,
      background: background || 'Adventurer',
    });

    return res.status(201).json(character);
  } catch (_error) {
    return res.status(500).json({ error: 'Failed to create character' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const character = await Character.findOne({ _id: req.params.id, userId: req.user.id });
    if (!character) {
      return res.status(404).json({ error: 'Character not found' });
    }

    return res.status(200).json(character);
  } catch (_error) {
    return res.status(500).json({ error: 'Failed to fetch character' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Character.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!deleted) {
      return res.status(404).json({ error: 'Character not found' });
    }

    return res.status(200).json({ message: 'Character deleted' });
  } catch (_error) {
    return res.status(500).json({ error: 'Failed to delete character' });
  }
});

module.exports = router;
