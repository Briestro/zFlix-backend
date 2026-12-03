const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');
const auth = require('../auth');

// POST /movies/addMovie — admin only
router.post('/addMovie', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) return res.status(403).json({ message: 'Access denied' });
    const { title, director, year, description, genre } = req.body;
    const movie = await Movie.create({ title, director, year, description, genre });
    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /movies/getMovies — all users
router.get('/getMovies', auth, async (req, res) => {
  try {
    const movies = await Movie.find();
    res.status(200).json({ movies });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /movies/getMovie/:id — all users
router.get('/getMovie/:id', auth, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.status(200).json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /movies/updateMovie/:id — admin only
router.put('/updateMovie/:id', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) return res.status(403).json({ message: 'Access denied' });
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.status(200).json({ message: 'Movie updated', movie });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /movies/deleteMovie/:id — admin only
router.delete('/deleteMovie/:id', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) return res.status(403).json({ message: 'Access denied' });
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.status(200).json({ message: 'Movie deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /movies/addComment/:id — all users
router.post('/addComment/:id', auth, async (req, res) => {
  try {
    const { comment } = req.body;
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    movie.comments.push({ userId: req.user.id, comment });
    await movie.save();
    res.status(200).json({ message: 'Comment added', movie });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /movies/getComments/:id — all users
router.get('/getComments/:id', auth, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.status(200).json({ comments: movie.comments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;