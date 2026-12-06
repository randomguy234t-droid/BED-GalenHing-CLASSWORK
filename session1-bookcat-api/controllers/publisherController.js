const publisherModel = require('../models/publisherModel');

async function getAllPublishers(req, res) {
    try {
        const publishers = await publisherModel.getAllPublishers();
        res.status(200).json(publishers);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function getPublisherById(req, res) {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' });
    }

    try {
        const publisher = await publisherModel.getPublisherById(id);

        if (publisher === null) {
            return res.status(404).json({ error: 'Publisher not found' });
        }

        res.status(200).json(publisher);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function createPublisher(req, res) {
    const { id, name } = req.body;

    try {
        const publisher = await publisherModel.createPublisher(id, name);

        res.status(201).json(publisher);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function updatePublisher(req, res) {
    const id = parseInt(req.params.id);
    const { name } = req.body || {};

    if (isNaN(id) || !name) {
        return res.status(400).json({ error: 'Invalid ID or name' });
    }

    try {
        const publisher = await publisherModel.updatePublisher(id, name);

        if (publisher === null) {
            return res.status(404).json({ error: 'Publisher not found' });
        }

        res.status(200).json(publisher);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function deletePublisher(req, res) {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' });
    }

    try {
        const deleted = await publisherModel.deletePublisher(id);

        if (!deleted) {
            return res.status(404).json({ error: 'Publisher not found' });
        }

        res.status(204).send();
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

module.exports = {
    getAllPublishers,
    getPublisherById,
    createPublisher,
    updatePublisher,
    deletePublisher
};