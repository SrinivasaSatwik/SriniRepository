const express = require('express');
const router = express.Router();

// Get all items
router.get('/items', (req, res) => {
    res.json({
        items: [
            { id: 1, name: 'Item 1' },
            { id: 2, name: 'Item 2' },
            { id: 3, name: 'Item 3' },
            { id: 4, name: 'Item 4' }
        ]
    });
});

// Get item by id
router.get('/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    res.json({ id, name: `Item ${id}` });
});

module.exports = router;