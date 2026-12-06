const authorModel = require('../models/authorModel');

async function getAllAuthors(req, res) {
    try {
        const authors = await authorModel.getAllAuthors();
        res.status(200).json(authors);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function getAuthorById(req, res) {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' });
    }

    try {
        const author = await authorModel.getAuthorById(id);

        if (author === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json(author);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function createAuthor(req, res) {
    try {
        const author = await authorModel.createAuthor(
            req.body.id,
            req.body.name
        );

        res.status(201).json(author);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function updateAuthor(req, res) {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' });
    }

    try {
        const author = await authorModel.updateAuthor(
            id,
            req.body.name
        );

        if (author === null) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(200).json(author);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

async function deleteAuthor(req, res) {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' });
    }

    try {
        const deleted = await authorModel.deleteAuthor(id);

        if (!deleted) {
            return res.status(404).json({ error: 'Not found' });
        }

        res.status(204).send();
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
}

module.exports = {
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};